import React, { useState } from "react";

const tabs = [
    "Personal Information",
    "Account & Privacy",
    "Chrome Extension Integration",
    "Payment & Subscriptions",
];

const Settings: React.FC = () => {
    const [activeTab, setActiveTab] = useState("Personal Information");

    return (
        <div className="text-white px-8 py-6">
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-gray-400 mt-2">
                Reflect on your behavior. Refine your edge. Realign with opportunity.
            </p>

            <div className="mt-8 bg-[#121212] rounded-2xl p-10 w-full max-w-full
        bg-gradient-to-b from-white/5 to-black/10
        backdrop-blur-md border border-white/10 shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)]">

                {/* Tabs */}
                <div className="flex justify-between border-b border-white/10 pb-2 mb-6">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-2 font-medium text-sm transition-all ${activeTab === tab
                                ? "text-white border-b-2 border-blue-500"
                                : "text-gray-400 hover:text-white"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                {activeTab === "Personal Information" && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold">Personal Information</h2>

                        <div className="grid grid-cols-2 gap-6 text-sm text-gray-300">
                            {/* Left labels */}
                            <div className="space-y-4">
                                <div>
                                    <p className="text-white font-medium">Legal name</p>
                                    <p className="text-gray-500">Peter Griffin</p>
                                </div>
                                <div>
                                    <p className="text-white font-medium">Email address</p>
                                    <p className="text-gray-500">h***o@designsdrops.op</p>
                                </div>
                                <div>
                                    <p className="text-white font-medium">Phone numbers</p>
                                    <p className="text-gray-500">Add a number so for 2 factor authentication</p>
                                </div>
                                <div>
                                    <p className="text-white font-medium">Subscription</p>
                                    <p className="text-gray-500">Current plan</p>
                                </div>
                                <div>
                                    <p className="text-white font-medium">Next billing date</p>
                                    <p className="text-gray-500">21 July 2025</p>
                                </div>
                            </div>

                            {/* Right actions */}
                            <div className="space-y-4 text-right text-sm text-secondary underline">
                                <p className="cursor-pointer hover:underline">Upgrade</p>
                                <p className="cursor-pointer hover:underline">Edit</p>
                                <p className="cursor-pointer hover:underline">Edit</p>
                                <p className="cursor-pointer hover:underline">Add</p>
                                <p className="cursor-pointer text-gray-300">Trial</p>
                                <p className="cursor-pointer hover:underline">Upgrade</p>
                                <p className="cursor-pointer hover:underline">Cancel</p>
                            </div>
                        </div>

                        <div className="mt-8 flex items-center justify-center flex-col gap-4">
                            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2 rounded-md font-medium hover:opacity-90 transition text-xs">
                                Save changes
                            </button>
                            <button className="text-sm text-gray-400 underline">
                                Discard Changes
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Settings;
