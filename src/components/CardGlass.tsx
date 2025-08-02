// src/components/CardGlass.tsx
import React from "react";

type Props = {
    title: string;
    strike: string;
    price: string;
    borderColor: "border-green-500" | "border-red-500";
};

const CardGlass = ({ title, strike, price, borderColor }: Props) => {
    return (
        <div className="w-56 shrink-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg px-4 py-5 text-center">
            <div className="text-xs text-gray-300 mb-1">ODTE</div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-sm">{strike} @ {price}</p>

            {/* <div className={`mt-3 h-1 rounded-full ${borderColor}`} /> */}
            <div className="h-0.5 w-full my-3" style={{ backgroundColor: borderColor }} />

            <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium px-4 py-2 rounded-full">
                0:59 to trade
            </button>
            <p className="text-xs mt-2 text-gray-400 cursor-pointer underline">Learn more</p>
        </div>
    );
};

export default CardGlass;
