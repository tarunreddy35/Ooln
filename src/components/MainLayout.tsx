// src/components/MainLayout.tsx
import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import LogoutModal from "./LogoutModal";

const MainLayout: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Determine active page based on pathname
    const activePage = location.pathname.split("/")[1] || "dashboard";

    // Map URL path to sidebar keys (lowercase)
    const pageKey = activePage.toLowerCase();

    // Handler to navigate on sidebar click
    const handleChangePage = (page: string) => {
        navigate(`/app/${page.toLowerCase()}`);
    };
    return (
        <div className="flex min-h-screen bg-black text-white font-sans">
            <Sidebar activePage={pageKey} onChangePage={handleChangePage} />
            <div className="flex-1 p-8 min-h-screen max-h-screen overflow-y-auto">
                <Outlet />
            </div>

        </div>
    );
};

export default MainLayout;
