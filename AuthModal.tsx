
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface AuthModalProps {
  mode: 'signin' | 'signup';
  onClose: () => void;
  onLogin: ReturnType<typeof useAuth>['login'];
  onSignup: ReturnType<typeof useAuth>['signup'];
  setMode: (mode: 'signin' | 'signup') => void;
  showNotification: (message: string) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose, onLogin, onSignup, setMode, showNotification }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        let result: { success: boolean, message: string };
        if (mode === 'signup') {
            if (!name) {
                setError('Name is required.');
                return;
            }
            result = onSignup(name, email, password);
        } else {
            result = onLogin(email, password);
        }

        if (result.success) {
            showNotification(result.message);
            onClose();
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg p-8 w-full max-w-md m-4 relative shadow-2xl">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl font-light">&times;</button>
                <h2 className="text-3xl font-bold text-center mb-6">{mode === 'signin' ? 'Sign In' : 'Sign Up'}</h2>
                
                {error && <p className="bg-red-900/50 text-red-300 p-3 rounded mb-4 text-center text-sm">{error}</p>}
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {mode === 'signup' && (
                        <div>
                            <label className="block text-gray-400 mb-2" htmlFor="name">Name</label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                                required
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-gray-400 mb-2" htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-2" htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition duration-300 mt-6">
                        {mode === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>
                <p className="text-center mt-6 text-gray-400 text-sm">
                    {mode === 'signin' ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={() => {setError(''); setMode(mode === 'signin' ? 'signup' : 'signin')}} className="text-blue-400 hover:underline font-semibold">
                        {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default AuthModal;
