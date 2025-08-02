// src/pages/Login.tsx
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate();

    const handleConnect = () => {
        // After broker connection logic
        navigate("/connect-broker"); // Navigates to MainLayout with dashboard
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] relative overflow-hidden">
            {/* Radial gradient background */}
            <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,_rgba(80,0,255,0.25)_0%,_transparent_70%)] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none z-0" />

            {/* Frosted Glass Card with subtle border */}
            <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl w-full max-w-md p-8 transition-all">
                {/* Header */}
                <div className="flex flex-col items-start mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-md flex items-center justify-center mb-4">
                        <span className="text-white text-2xl font-bold">Q</span>
                    </div>
                    <h1 className="text-white text-2xl font-semibold">Log In</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        New to Ooln?{' '}
                        <Link to="/signup" className="font-semibold text-white cursor-pointer hover:underline">
                            Get Started
                        </Link>
                    </p>
                </div>

                {/* Form */}
                <form className="space-y-4">
                    <div>
                        <label className="block text-gray-400 mb-1 text-sm">Email</label>
                        <input
                            type="email"
                            placeholder="andri@ooln.ai"
                            className="w-full px-4 py-2 rounded-md bg-[#303030] shadow-[0_0_10px_rgba(0,0,0,0.4)] text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-600 border border-white/20"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-1 text-sm">Password (min. 8 characters)</label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                className="w-full px-4 py-2 rounded-md bg-[#303030] shadow-[0_0_10px_rgba(0,0,0,0.4)] text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-600 border border-white/20"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                                👁
                            </button>
                        </div>
                    </div>

                    <div className="text-sm text-white hover:underline cursor-pointer">
                        Forgot your password?
                    </div>

                    <button
                        onClick={handleConnect}
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-md font-medium hover:opacity-90 transition"
                    >
                        Log In
                    </button>

                    <div className="flex items-center gap-2 text-gray-500 justify-center text-sm">
                        <span className="text-xs">or</span>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 border border-white/20 text-white py-2 rounded-md hover:bg-white/10 transition">
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                        Log in with Google
                    </button>

                    <button className="w-full flex items-center justify-center gap-2 border border-white/20 text-white py-2 rounded-md bg-[#23272a] hover:bg-[#2b2f33] transition">
                        <img src="https://www.svgrepo.com/show/353655/discord-icon.svg" alt="Discord" className="w-5 h-5" />
                        Log in with Discord
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login
