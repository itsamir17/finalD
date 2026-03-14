import { useState } from 'react';
import { SignIn } from './SignIn';
import { SignUp } from './SignUp';

export const AuthContainer = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="flex gap-4 mb-6">
        <button
          id="signInButton"
          onClick={() => setIsSignIn(true)}
          className={`flex-1 py-2 px-4 rounded-md font-bold transition-colors ${
            isSignIn
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Sign In
        </button>
        <button
          id="signUpButton"
          onClick={() => setIsSignIn(false)}
          className={`flex-1 py-2 px-4 rounded-md font-bold transition-colors ${
            !isSignIn
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Sign Up
        </button>
      </div>

      <div id="signIn" style={{ display: isSignIn ? 'block' : 'none' }}>
        {isSignIn && <SignIn />}
      </div>

      <div id="signup" style={{ display: !isSignIn ? 'block' : 'none' }}>
        {!isSignIn && <SignUp onSuccess={() => setIsSignIn(true)} />}
      </div>
    </div>
  );
};