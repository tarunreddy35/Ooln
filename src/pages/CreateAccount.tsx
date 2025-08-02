// src/pages/CreateAccount.tsx
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const CreateAccount: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [amount, setAmount] = useState(0)
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        navigate('/connect-broker')
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] relative overflow-hidden">
            {/* Radial Background */}
            <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,_rgba(80,0,255,0.25)_0%,_transparent_70%)] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none z-0" />

            {/* Glass Card */}
            <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl w-full max-w-md p-8 transition-all">
                {/* Header */}
                <div className="flex flex-col items-start mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-md flex items-center justify-center mb-4">
                        <span className="text-white text-2xl font-bold">Q</span>
                    </div>
                    <h1 className="text-white text-2xl font-semibold">Create Account</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        Already have an account?{' '}
                        <Link to="/" className="font-semibold text-white hover:underline">
                            Log In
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

                    <div>
                        <label className="block text-sm text-purple-300 mb-2">
                            How much money are you willing to lose per trade?
                        </label>

                        <div className="bg-[#303030] border border-white/10 rounded-lg px-4 py-3 w-full">
                            <div className="flex justify-between text-sm text-white  font-medium items-center">
                                <span>$0</span>
                                <input
                                    type="range"
                                    min={0}
                                    max={1000}
                                    value={amount}
                                    onChange={(e) => setAmount(Number(e.target.value))}
                                    className="w-full h-2 rounded-lg appearance-none bg-gray-500 outline-none transition-all accent-white mx-2"
                                    style={{
                                        WebkitAppearance: 'none',
                                        appearance: 'none',
                                    }}
                                />
                                <span>$1000</span>
                            </div>
                        </div>
                    </div>


                    <p className="text-xs text-gray-400 text-center">
                        By creating an account you agree to our{' '}
                        <span className="text-white font-medium cursor-pointer hover:underline">Terms of service</span>
                    </p>


                    <button
                        onClick={handleSubmit}
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-md font-medium hover:opacity-90 transition"
                    >
                        Create Account
                    </button>

                    <div className="flex items-center gap-2 text-gray-500 justify-center text-sm">
                        <span className="text-xs">or</span>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 border border-white/20 text-white py-2 rounded-md hover:bg-white/10 transition">
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                        Continue with Google
                    </button>

                    <button className="w-full flex items-center justify-center gap-2 border border-white/20 text-white py-2 rounded-md bg-[#23272a] hover:bg-[#2b2f33] transition">
                        <img src="https://www.svgrepo.com/show/353655/discord-icon.svg" alt="Discord" className="w-5 h-5" />
                        Continue with Discord
                    </button>
                </form>
            </div>
        </div>
    )
}

export default CreateAccount
