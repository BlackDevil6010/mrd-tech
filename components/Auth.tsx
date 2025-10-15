import React, { useState } from 'react';
import { User } from '../types';
import { IconHeartbeat } from './shared/Icons';

interface AuthProps {
    mode: 'login' | 'register';
    onAuthSuccess: (user: User) => void;
    onBack: () => void;
}

const Auth: React.FC<AuthProps> = ({ mode, onAuthSuccess, onBack }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const isRegister = mode === 'register';

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (isRegister) {
            if (!name || !email || !password) {
                setError('All fields are required.');
                return;
            }
            // Simulate registration
            const newUser: User = { name, email };
            onAuthSuccess(newUser);
        } else {
            if (!email || !password) {
                setError('Email and password are required.');
                return;
            }
            // Simulate login. In a real app, you'd check credentials.
            onAuthSuccess({ name: 'Demo User', email });
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 p-6">
             <div className="flex-1 flex flex-col justify-center animate-fade-in">
                <div className="text-center mb-8">
                    <div className="inline-block bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-full shadow-lg shadow-cyan-500/30 mb-4">
                        <IconHeartbeat className="h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800">
                        {isRegister ? 'Create Account' : 'Welcome Back'}
                    </h2>
                    <p className="text-gray-500 mt-1">
                        {isRegister ? 'Join our community to stay healthy.' : 'Please sign in to continue.'}
                    </p>
                </div>


                <form onSubmit={handleSubmit} className="space-y-4">
                    {isRegister && (
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="block w-full px-4 py-3 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-base"
                                placeholder="e.g. Jane Doe"
                            />
                        </div>
                    )}
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="block w-full px-4 py-3 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-base"
                            placeholder="you@example.com"
                        />
                    </div>
                     <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="block w-full px-4 py-3 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-base"
                            placeholder="••••••••"
                        />
                    </div>

                    {error && <p className="text-red-500 text-center font-semibold pt-2">{error}</p>}

                    <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold py-3.5 px-4 rounded-xl text-lg hover:opacity-90 transition-all duration-300 shadow-lg shadow-cyan-500/30 transform active:scale-95"
                    >
                        {isRegister ? 'Register' : 'Login'}
                    </button>
                    </div>
                </form>
            </div>
             <div className="py-4 text-center">
                <button onClick={onBack} className="text-base font-semibold text-gray-500 hover:text-gray-800 transition-colors">
                    &larr; Back to Welcome
                </button>
            </div>
        </div>
    );
};

export default Auth;