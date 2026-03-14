import { useAuth } from '../hooks/useAuth';
import AuthApp from './auth/AuthApp';
import DashboardApp from './dashboard/DashboardApp';

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <span>Loading...</span>
      </div>
    );
  }

  // 🔹 Vérifie que user existe et que email n'est pas null
  if (!user || !user.email) {
    return <AuthApp />;
  }

  // ✅ Ici, on est sûr que user.email est string
  const safeUser = {
    email: user.email,
    name: user.displayName || undefined,
    photoURL: user.photoURL || undefined,
  };

  return <DashboardApp user={safeUser} />;
}
