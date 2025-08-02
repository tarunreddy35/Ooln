// components/LogoutModal.tsx
import React from "react";
import { LogOut } from "lucide-react";

type LogoutModalProps = {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
};

const LogoutModal: React.FC<LogoutModalProps> = ({
    isOpen,
    onConfirm,
    onCancel,
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-[#1a1a1a] text-white rounded-2xl p-6 w-80 shadow-lg relative flex flex-col items-center">
                <div className="bg-[#262626] w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <LogOut className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-lg font-semibold mb-2">Log out</h2>

                <button
                    onClick={onConfirm}
                    className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-md w-full mt-4"
                >
                    Log out
                </button>
                <button
                    onClick={onCancel}
                    className="mt-2 text-sm text-gray-400 hover:underline"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};

export default LogoutModal;
