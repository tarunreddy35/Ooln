import React, { useState } from "react";
import PerformanceView from "../components/PerformanceView";
import SummaryView from "../components/SummaryView";

const Dashboard: React.FC = () => {
    const [viewIndex, setViewIndex] = useState(0);

    const handleNext = () => {
        setViewIndex((prev) => (prev + 1) % 2);
    };
    return (
        <div className="flex flex-col text-white h-full ">

            <div className="mb-10">
                <h1 className="text-3xl font-bold">Your dashboard</h1>
                <p className="text-gray-400 mt-2">
                    Reflect on your behavior. Refine your edge. Realign with opportunity.
                </p>
            </div>
            {/* Render View */}
            {viewIndex === 0 ?
                <div className="flex justify-center items-start w-full relative">

                    <PerformanceView />
                </div>

                :

                <div className="flex justify-start items-start w-full relative">
                    <SummaryView />
                </div>
            }

            <button
                onClick={handleNext}
                className={`w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-md border border-white/10 bg-[#121212] hover:bg-[#2a2a2a] text-white shadow-md absolute top-1/2 ${viewIndex === 0 ? "right-[12rem]" : "right-[2rem]"} -translate-y-1/2`}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Dots */}
            <div className="mt-6 flex items-center justify-center">
                <div className="flex space-x-1">
                    <span className={`w-2 h-2 rounded-full ${viewIndex === 0 ? "bg-white" : "bg-gray-500"}`} />
                    <span className={`w-2 h-2 rounded-full ${viewIndex === 1 ? "bg-white" : "bg-gray-500"}`} />
                </div>
            </div>


        </div>
    );
};

export default Dashboard;
