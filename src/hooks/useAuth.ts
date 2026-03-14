import { useEffect, useState } from 'react';
import { auth, db } from '../config/firebaseConfig';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';

export const useAuth = () => {
  const [error, setError] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const showMessage = (msg: string, isError: boolean = false) => {
    if (isError) {
      setError(msg);
      setTimeout(() => setError(''), 5000);
    } else {
      setMessage(msg);
      setTimeout(() => setMessage(''), 5000);
    }
  };

  const signUp = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string
  ) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userData = {
        email: email,
        firstName: firstName,
        lastName: lastName,
        createdAt: new Date().toISOString()
      };

      const docRef = doc(db, 'users', user.uid);
      await setDoc(docRef, userData);

      showMessage('Account Created Successfully');
      setLoading(false);
      return { success: true, user };
    } catch (error: any) {
      setLoading(false);
      const errorCode = error.code;
      console.error('Sign up error:', error);
      if (errorCode === 'auth/email-already-in-use') {
        showMessage('Email Address Already Exists !!!', true);
      } else {
        showMessage(`Error: ${error.message || 'Unable to create User'}`, true);
      }
      return { success: false, error };
    }
  };
  /* Modification de abdou */
  const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);






  /* Modification de abdou */
  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      localStorage.setItem('loggedInUserId', user.uid);
      showMessage('Login is successful');
      setLoading(false);
      return { success: true, user };
    } catch (error: any) {
      setLoading(false);
      const errorCode = error.code;
      if (errorCode === 'auth/invalid-credential') {
        showMessage('Incorrect Email or Password', true);
      } else {
        showMessage('Account does not Exist', true);
      }
      return { success: false, error };
    }
  };

  const googleSignIn = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userData = {
        email: user.email,
        firstName: user.displayName?.split(' ')[0] || '',
        lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
        photoURL: user.photoURL || '',
        createdAt: new Date().toISOString(),
        authProvider: 'google'
      };

      const docRef = doc(db, 'users', user.uid);
      await setDoc(docRef, userData, { merge: true });

      localStorage.setItem('loggedInUserId', user.uid);
      showMessage('Google sign-in successful');
      setLoading(false);
      return { success: true, user };
    } catch (error: any) {
      setLoading(false);
      const errorCode = error.code;
      console.error('Google sign-in error:', error);
      if (errorCode === 'auth/popup-closed-by-user') {
        showMessage('Sign-in cancelled', true);
      } else {
        showMessage(`Google sign-in failed: ${error.message}`, true);
      }
      return { success: false, error };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('loggedInUserId');
      showMessage('Logged out successfully');
      return { success: true };
    } catch (error) {
      showMessage('Error logging out', true);
      return { success: false, error };
    }
  };

  return {
    user,
    signUp,
    signIn,
    googleSignIn,
    logout,
    error,
    message,
    loading
  };
};