import React, { useState } from "react";
import {
    BarChart,
    Eye,
    Settings,
    LogOut,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LogoutModal from "./LogoutModal";

type SidebarProps = {
    activePage: string;
    onChangePage: (page: string) => void;
};

const Sidebar: React.FC<SidebarProps> = ({ activePage, onChangePage }) => {
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const navigate = useNavigate();

    const menuItems = [
        { label: "Dashboard", key: "dashboard", icon: <BarChart className="w-5 h-5" /> },
        { label: "Watchlist", key: "watchlist", icon: <Eye className="w-5 h-5" /> },
        { label: "Settings", key: "settings", icon: <Settings className="w-5 h-5" /> },
        { label: "Logout", key: "logout", icon: <LogOut className="w-5 h-5" /> },
    ];

    const handleLogout = () => {
        setShowLogoutModal(true);
    };

    const confirmLogout = () => {
        setShowLogoutModal(false);
        navigate("/"); // Or redirect to login page
    };
    const location = useLocation();

    return (
        <>
            <aside className="w-60 flex flex-col justify-between p-6 space-y-10
                bg-gradient-to-b from-white/10 to-black/10
                backdrop-blur-md border-r border-t border-white/10
                relative shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)] h-screen-10 mx-3 my-4 rounded-2xl">

                {/* Logo */}
                <div className="flex items-center space-x-2 mb-10">
                    <div>
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-md flex items-center justify-center text-white font-bold text-xl">
                                Q
                            </div>
                            <h1 className="text-3xl font-extrabold tracking-tight">Ooln</h1>

                        </div>
                        <Link to="/sample-dashboard" className="text-sm text-gray-400 hover:underline" target="_blank">
                            Activate Loto Mode
                        </Link>
                    </div>
                </div>


                {/* Menu Items */}
                <div>
                    {menuItems.map((item) => {
                        const isActive = location.pathname.split("/")[2] || "dashboard";
                        console.log(isActive, "isActive")

                        return (
                            <button
                                key={item.key}
                                onClick={() =>
                                    item.key === "logout"
                                        ? handleLogout()
                                        : onChangePage(item.key)
                                }

                                className={`text-left flex items-center w-full px-4 my-2 py-2 rounded-md font-medium transition-all ${isActive === item.label.toLocaleLowerCase()
                                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                                    : "text-gray-400 hover:bg-white/10"
                                    }`}
                            >
                                {item.icon}
                                <span className="ml-4">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            </aside>

            {/* Logout Modal */}
            <LogoutModal
                isOpen={showLogoutModal}
                onConfirm={confirmLogout}
                onCancel={() => setShowLogoutModal(false)}
            />
        </>
    );
};

export default Sidebar;
