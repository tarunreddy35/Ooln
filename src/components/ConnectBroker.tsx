import React from "react";
import { useNavigate } from "react-router-dom";

const ConnectBroker: React.FC = () => {
    const navigate = useNavigate();

    const handleConnect = () => {
        // After broker connection logic
        navigate("/app"); // Navigates to MainLayout with dashboard
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] relative overflow-hidden">
            <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,_rgba(80,0,255,0.25)_0%,_transparent_70%)] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none z-0" />
            <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl max-w-md p-8 text-white text-left">
                <h2 className="text-lg font-semibold mb-2">Connect your Broker</h2>
                <p className="text-gray-300 mb-6">
                    Turn your trading patterns into powerful insights. Link your brokerage securely and let your real trades tell the full story.
                </p>
                <div className="items-center justify-center flex">
                    <button onClick={handleConnect} className="inline-flex items-center justify-center px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-md shadow-md hover:opacity-90 transition duration-300 mx-auto">
                        <span className="text-white text-sm font-medium mr-2">Connect via</span>
                        <span className="font-semibold text-white">SnapTrade</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConnectBroker;
