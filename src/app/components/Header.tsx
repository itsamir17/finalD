import { useState } from 'react';
import { Settings, User, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
  user: {
    email: string;
    name?: string;
    photoURL?: string;
  };
}


export function Header({ selectedModel, onModelChange, user }: HeaderProps) {
  const models = ['Model 1', 'Model 2', 'Model 3'];
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    // 🔥 App.tsx affichera automatiquement AuthApp
  };

  return (
    <div className="h-16 bg-white border-b border-[#e5e5e5] flex items-center justify-between px-6 relative">
      {/* Model Selector */}
      <div className="flex gap-2">
        {models.map((model) => (
          <button
            key={model}
            onClick={() => onModelChange(model)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              selectedModel === model
                ? 'bg-[#7a8b6a] text-white'
                : 'bg-[#f5f3ef] text-[#5a6b4a] hover:bg-[#ebe9e3]'
            }`}
          >
            {model}
          </button>
        ))}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4 relative">
        <button className="p-2 hover:bg-[#f5f3ef] rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-[#5a6b4a]" />
        </button>

        {/* Avatar */}
        <div
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full bg-[#7a8b6a] flex items-center justify-center cursor-pointer overflow-hidden"
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.name || 'User'}
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-5 h-5 text-white" />
          )}
        </div>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 top-14 w-40 bg-white border border-[#e5e5e5] rounded-lg shadow-lg overflow-hidden z-50">
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 flex items-center gap-2 text-sm text-red-600 hover:bg-[#f5f3ef]"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
