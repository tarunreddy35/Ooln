// src/components/FloatingExtensionUI.tsx
import React, { useEffect, useState } from "react";
import { Settings, Brain, X } from "lucide-react";
import CardGlass from "./CardGlass";

const FloatingExtensionUI = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isOpen2, setIsOpen2] = useState(false);
    const [isOpen3, setIsOpen3] = useState(false);
    const [isOpen4, setIsOpen4] = useState(false);
    const [isOpen5, setIsOpen5] = useState(false);
    const [isOpen6, setIsOpen6] = useState(false);
    const [isOpen7, setIsOpen7] = useState(true);

    const data = [
        { title: "QQQ", strike: "90P", price: "$1.90", borderColor: "#22c55e" },
        { title: "SPY", strike: "58C", price: "$4.51", borderColor: "#22c55e" },
        { title: "XLF", strike: "39P", price: "$2.41", borderColor: "#ef4444" },
        { title: "IWM", strike: "322P", price: "$2.41", borderColor: "#22c55e" },
        { title: "XLR", strike: "390P", price: "$6.21", borderColor: "#ef4444" },
        { title: "DIA", strike: "321P", price: "$12.13", borderColor: "#ef4444" },
    ];

    useEffect(() => {
        if (isOpen2) {
            const timer = setTimeout(() => {
                setIsOpen2(false);
                setIsOpen3(true);
            }, 3000); // 5 seconds

            return () => clearTimeout(timer);
        }
    }, [isOpen2]);


    useEffect(() => {
        if (isOpen4) {
            setIsOpen4(false)
            setIsOpen5(true)
        }
    }, [isOpen4, isOpen5])

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg flex items-center justify-center"
            >
                <span className="text-2xl font-bold">Q</span>
            </button>

            {/* Popup Menu */}
            {isOpen && (
                <>
                    <ActivateLotoMode setIsOpen={setIsOpen} loadingOpen={setIsOpen2} />
                </>
            )}

            {isOpen2 && (
                <>
                    <OpenViewOne setIsOpen={setIsOpen2} />
                    <div
                        className="pointer-events-none fixed inset-0 z-50 border-4"
                        style={{
                            borderColor: '#0037ffff',
                            boxShadow: '0 0 12px #0000ffff'
                        }}
                    ></div>
                </>
            )}

            {isOpen3 && (
                <>
                    <CloseTrade setIsOpen={setIsOpen3} closeTrade={setIsOpen4} />

                    <div
                        className="pointer-events-none fixed inset-0 z-50 border-4"
                        style={{
                            borderColor: '#ff0000ff',
                            boxShadow: '0 0 12px #ff0000ff'
                        }}
                    ></div>

                </>
            )}




            {isOpen4 && (
                <>
                    <TradeClosed setIsOpen={setIsOpen4} />
                    <div
                        className="pointer-events-none fixed inset-0 z-50 border-4"
                        style={{
                            borderColor: '#ff0000ff',
                            boxShadow: '0 0 12px #ff0000ff'
                        }}
                    ></div>
                </>
            )}

            {isOpen5 && (
                <>
                    <StartOlan setIsOpen={setIsOpen5} />
                    <div
                        className="pointer-events-none fixed inset-0 z-50 border-4"
                        style={{
                            borderColor: '#0037ffff',
                            boxShadow: '0 0 12px #0000ffff'
                        }}
                    ></div>
                </>
            )}

            {isOpen6 && (
                <>
                    <TradeSentToBroker setIsOpen={setIsOpen6} />
                    <div
                        className="pointer-events-none fixed inset-0 z-50 border-4"
                        style={{
                            borderColor: '#0037ffff',
                            boxShadow: '0 0 12px #0000ffff'
                        }}
                    ></div>
                </>
            )}




            {isOpen7 && (<>

                <div className="fixed bottom-[4rem] left-[50%] translate-x-[-50%] z-40 w-[80%]">
                    <div
                        className="absolute inset-1 backdrop-blur-sm w-full"
                        onClick={() => setIsOpen(false)}
                    />
                    {/* Glass Card */}
                    <div className="relative w-full p-6 rounded-2xl border border-white/10  backdrop-blur-sm shadow-xl text-white w-full">

                        <div className="flex gap-4 overflow-x-auto hide-scrollbar">
                            {data.map((item, i) => (
                                <CardGlass
                                    key={i}
                                    title={item.title}
                                    strike={item.strike}
                                    price={item.price}
                                    borderColor={item.borderColor as any}
                                />
                            ))}
                        </div>

                    </div>
                </div>


            </>)}

        </>
    );
};

export default FloatingExtensionUI;


const OpenViewOne = ({ setIsOpen }: { setIsOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
    return (
        <>
            <div className="fixed top-[5.5rem] right-6 z-40 w-96">
                <div
                    className="absolute inset-1 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
                {/* Glass Card */}
                <div className="relative w-full max-w-md p-6 rounded-2xl border border-white/10  backdrop-blur-sm shadow-xl text-white w-full">
                    {/* Close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                    <h2 className="text-xl font-semibold mb-2">Trading session ended</h2>
                    <p className="text-sm text-gray-300 mb-6">
                        The highlights from your trading session are loading ...
                    </p>
                    <div className="flex justify-center">
                        <div className="w-12 h-12 border-[5px] border-t-blue-500 border-b-green-400 border-l-transparent border-r-transparent rounded-full animate-spin" />
                    </div>
                </div>
            </div>
        </>
    )
}


const ActivateLotoMode = ({ setIsOpen, loadingOpen }: { setIsOpen: React.Dispatch<React.SetStateAction<boolean>>, loadingOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
    return (
        <>
            <div className="fixed top-[5.5rem] right-6 z-40 w-96">
                <div
                    className="absolute inset-1 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
                {/* Glass Card */}
                <div className="relative w-full max-w-md p-6 rounded-2xl border border-white/10  backdrop-blur-sm shadow-xl text-white w-full">
                    {/* Close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>

                    <h2 className="text-xl font-semibold mb-2">
                        10 minutes to market close!
                    </h2>
                    <p className="text-sm text-gray-300 mb-6">
                        Go all-in on high-risk, high-reward trades - no stop losses, just pure moonshot potential based on our recommendations.
                    </p>

                    <button
                        onClick={() => {
                            loadingOpen(true)
                            setIsOpen(false)
                        }}
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2 text-sm rounded-md font-medium hover:opacity-90 transition"
                    >
                        Activate Lotto Mode
                    </button>
                </div>
            </div>
        </>
    )
}
const CloseTrade = ({ setIsOpen, closeTrade }: { setIsOpen: React.Dispatch<React.SetStateAction<boolean>>, closeTrade: React.Dispatch<React.SetStateAction<boolean>> }) => {
    return (
        <>
            <div className="fixed top-[5.5rem] right-6 z-40 w-96">
                <div
                    className="absolute inset-1 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
                {/* Glass Card */}
                <div className="relative w-full max-w-md p-6 rounded-2xl border border-white/10  backdrop-blur-sm shadow-xl text-white w-full">
                    {/* Close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>

                    <h2 className="text-xl font-semibold mb-2">
                        Lotto mode activated
                    </h2>
                    <p className="text-sm text-gray-300 mb-6">
                        10 minutes to market close $20 trade just hit QQQ! Let the high-stakes action begin!
                    </p>

                    <button
                        onClick={() => {
                            closeTrade(true)
                            setIsOpen(false)
                        }}
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-md w-full"
                    >
                        Close Trade
                    </button>
                </div>
            </div>
        </>
    )
}

const TradeClosed = ({ setIsOpen }: { setIsOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
    return (
        <>
            <div className="fixed top-[5.5rem] right-6 z-40 w-96">
                <div
                    className="absolute inset-1 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
                {/* Glass Card */}
                <div className="relative w-full max-w-md p-6 rounded-2xl border border-white/10  backdrop-blur-sm shadow-xl text-white w-full">
                    {/* Close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>

                    <h2 className="text-xl font-semibold mb-2">Trade closed</h2>
                    <p className="text-sm text-gray-300 ">
                        Exited $20 QQQ trade early-stop loss hit, resulting in $25 loss.
                    </p>
                </div>
            </div>
        </>
    )
}



const StartOlan = ({ setIsOpen }: { setIsOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
    return (
        <>

            <div className="fixed top-[5.5rem] right-6 z-40 w-96">
                <div
                    className="absolute inset-1 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
                {/* Glass Card */}
                <div className="relative w-full max-w-md p-6 rounded-2xl border border-white/10  backdrop-blur-sm shadow-xl text-white w-full">
                    {/* Close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>

                    <p className="text-sm text-gray-300 ">
                        Start speaking with Ooln, and let Ooln guide you through every step of your trade.
                    </p>
                </div>
            </div>

        </>
    )
}


const TradeSentToBroker = ({ setIsOpen }: { setIsOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
    const [status, setStatus] = useState('');
    return (
        <>

            <div className="fixed top-[5.5rem] right-6 z-40 w-96">
                <div
                    className="absolute inset-1 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
                {/* Glass Card */}
                <div className="relative w-full max-w-md p-6 rounded-2xl border border-white/10  backdrop-blur-sm shadow-xl text-white w-full">
                    {/* Close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>

                    <h2 className="text-xl font-semibold mb-2">Trade sent to broker</h2>

                    <p className="text-sm text-gray-300 ">
                        <label className="mb-3">
                            <input
                                className="mb-3"
                                type="radio"
                                value="entered"
                                checked={status === 'entered'}
                                onChange={() => setStatus('entered')}
                            />
                            Trade entered
                        </label>
                        <br />

                        <label className="mb-3">
                            <input
                                className="mb-3"
                                type="radio"
                                value="stopLoss"
                                checked={status === 'stopLoss'}
                                onChange={() => setStatus('stopLoss')}
                            />
                            Stop loss set
                        </label>
                        <br />

                        <label className="mb-3">
                            <input
                                className="mb-3"
                                type="radio"
                                value="takeProfit"
                                checked={status === 'takeProfit'}
                                onChange={() => setStatus('takeProfit')}
                            />
                            Take profit reached
                        </label>
                        <br />

                        <label className="mb-3">
                            <input
                                className="mb-3"
                                type="radio"
                                value="exited"
                                checked={status === 'exited'}
                                onChange={() => setStatus('exited')}
                            />
                            Trade exited
                        </label>
                    </p>
                </div>
            </div>
        </>
    )
}