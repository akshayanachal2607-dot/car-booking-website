
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  currentUser: User | null;
  onSignIn: () => void;
  onSignUp: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentUser, onSignIn, onSignUp, onLogout }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-700">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white tracking-wider">
          <span className="text-blue-400">Luxe</span>Ride
        </h1>
        <div>
          {currentUser ? (
            <div className="flex items-center space-x-4">
              <span className="text-gray-300 hidden sm:block">Welcome, {currentUser.name}!</span>
              <button
                onClick={onLogout}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="space-x-2">
              <button
                onClick={onSignIn}
                className="bg-transparent hover:bg-blue-600 text-blue-400 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded transition duration-300"
              >
                Sign In
              </button>
              <button
                onClick={onSignUp}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
