import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Bell, ChevronDown } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = React.useState(false);

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-widest text-gray-800">ALENTO</h1>
        
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 hover:bg-gray-100 rounded-lg p-2"
            >
              <img
                src={user?.profilePicture || 'https://via.placeholder.com/40'}
                alt={user?.name}
                className="w-10 h-10 rounded-full"
              />
              <span className="font-medium text-gray-800">{user?.name || 'Steve Rogers'}</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                <button className="w-full px-4 py-2 text-left hover:bg-gray-100">
                  Profile
                </button>
                <button className="w-full px-4 py-2 text-left hover:bg-gray-100">
                  Settings
                </button>
                <hr className="my-2" />
                <button
                  onClick={logout}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 text-red-600"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;