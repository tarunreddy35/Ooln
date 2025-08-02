import React from "react";

type Props = {
    title: string;
    strike: string;
    price: string;
    type: "call" | "put";
};

const ContractCard: React.FC<Props> = ({ title, strike, price, type }) => {
    const borderColor = type === "call" ? "border-green-500" : "border-red-500";

    return (
        <div className={`bg-[#08080a] rounded-2xl p-6 w-full max-w-4xl 
            bg-gradient-to-b from-white/5 to-black/10
  backdrop-blur-md border-r-2 border-t-2 border-b-2 border-l-2 border-white/10
  relative shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)] h-screen-10  rounded-2xl`}>
            <div className="text-gray-400 text-xs mb-1">ODTE</div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm mb-3">{strike} @ {price}</p>

            <div className="h-0.5 w-full my-3" style={{ backgroundColor: type === "call" ? "#22c55e" : "#ef4444" }} />


            <div className="space-y-1 text-xs text-gray-300">
                <p><strong className="text-white">Target</strong><br />542.50</p>
                <p><strong className="text-white">Risk</strong><br />Entry at $545.00, stop at $546.00</p>
                <p><strong className="text-white">Confidence Level</strong><br />Moderate</p>
                <p><strong className="text-white">Fit</strong><br />Fixed, low-risk</p>
            </div>

            <div className="mt-2">
                <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2 rounded-md font-medium hover:opacity-90 transition text-xs">
                    0:59 to trade
                </button>
            </div>

            <div className="absolute top-3 right-3 text-gray-600 cursor-pointer">-</div>
        </div>
    );
};

export default ContractCard;
