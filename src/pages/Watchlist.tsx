import React from "react";
import ContractCard from "../components/ContractCard";

type ContractType = "call" | "put";

interface Contract {
    id: number;
    title: string;
    strike: string;
    price: string;
    type: ContractType;
}

const addedContracts: Contract[] = [
    { id: 1, title: "XLE", strike: "90C", price: "$1.10", type: "call" },
    { id: 2, title: "MSFT", strike: "400P", price: "$2.45", type: "put" },
    { id: 3, title: "XLF", strike: "39P", price: "$0.65", type: "put" },
    { id: 4, title: "SPY", strike: "76C", price: "$3.20", type: "call" },
];

const recommendedContracts: Contract[] = [
    { id: 5, title: "META", strike: "90C", price: "$1.10", type: "put" },
    { id: 6, title: "QQQ", strike: "400P", price: "$2.45", type: "call" },
    { id: 7, title: "SPY", strike: "39P", price: "$0.65", type: "call" },
    { id: 8, title: "XLE", strike: "76C", price: "$3.20", type: "put" },
];

const Watchlist: React.FC = () => {
    return (
        <div className="px-8 py-10 text-white">
            <h1 className="text-3xl font-bold">Watchlist</h1>
            <p className="text-gray-400 mt-2">
                Reflect on your behavior. Refine your edge. Realign with opportunity.
            </p>

            {/* Added Contracts */}
            <div className="mt-10">
                <h2 className="text-xl font-semibold mb-4">Added contracts</h2>
                <div className="grid grid-cols-4 gap-6">
                    {addedContracts.map((contract) => (
                        <ContractCard key={contract.id} {...contract} />
                    ))}
                </div>
            </div>

            {/* Recommended Contracts */}
            <div className="mt-10">
                <h2 className="text-xl font-semibold mb-4">Recommended contracts</h2>
                <div className="grid grid-cols-4 gap-6">
                    {recommendedContracts.map((contract) => (
                        <ContractCard key={contract.id} {...contract} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Watchlist;
