import React from 'react'
import FloatingExtensionUI from '../components/FloatingExtensionUI'

const SampleDashboard = () => {

    return (
        <>
            <div className="h-screen bg-gray-900 text-gray-200 font-sans flex flex-col">
                {/* Top Bar */}
                <header className="flex items-center justify-between bg-gray-800 px-4 py-2">
                    <div className="text-white font-semibold text-lg">Robinhood</div>
                    <nav className="flex space-x-4 text-sm">
                        {["File", "Edit", "View", "History", "Bookmarks", "Profiles", "Tab", "Window", "Help"].map(
                            (item) => (
                                <div key={item} className="hover:text-green-400 cursor-pointer">
                                    {item}
                                </div>
                            )
                        )}
                    </nav>
                    <div className="flex items-center space-x-3">
                        <div>🔔</div>
                        <div>⚙️</div>
                        <div className="text-xs">Tue 03 Jun 09:20</div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex flex-1 overflow-hidden">
                    {/* Left Panel */}
                    <aside className="w-80 bg-gray-800 p-4 flex flex-col">
                        {/* Account Overview */}
                        <div className="mb-6">
                            <h2 className="font-semibold text-xl mb-2">Individual</h2>
                            <div className="text-3xl font-bold">$26,523.12</div>
                            <div className="text-green-400 text-sm mt-1">$201.82 (0.14%) today</div>
                            <button className="mt-4 bg-green-600 px-3 py-1 rounded text-sm font-semibold hover:bg-green-700">
                                Deposit
                            </button>
                            <div className="mt-6 text-sm">
                                <div>Buying power: <span className="font-semibold">$13,320.36</span></div>
                                <div>Options buying power: <span className="font-semibold">$9,283.10</span></div>
                            </div>
                        </div>

                        {/* Market Movers */}
                        <div className="flex-1 overflow-y-auto">
                            <h3 className="font-semibold text-lg mb-3">Market movers</h3>
                            <table className="w-full text-xs">
                                <thead className="text-gray-400 border-b border-gray-700">
                                    <tr>
                                        <th className="text-left pb-2">Symbol</th>
                                        <th className="text-right pb-2">Last</th>
                                        <th className="text-right pb-2">Net chg.</th>
                                        <th className="text-right pb-2">Change %</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { sym: "HMNI", last: "$183.86", net: "+$3.65", pct: "+1.36%", up: true },
                                        { sym: "AJGL", last: "$309.17", net: "+$40.92", pct: "+18.11%", up: true },
                                        { sym: "EAIT", last: "$189.18", net: "-$9.20", pct: "-0.23%", up: false },
                                        { sym: "WIJH", last: "$263.74", net: "+$16.63", pct: "+4.22%", up: true },
                                        { sym: "TISM", last: "$15.03", net: "-$0.08", pct: "-0.03%", up: false },
                                        { sym: "LISC", last: "$13.16", net: "-$1.07", pct: "-9.16%", up: false },
                                        { sym: "ICME", last: "$491.14", net: "+$96.02", pct: "+4.38%", up: true },
                                        { sym: "BTP", last: "$198.21", net: "+$8.09", pct: "+5.77%", up: true },
                                        { sym: "TTOF", last: "$82.44", net: "-$2.25", pct: "-1.26%", up: false },
                                        { sym: "SDMF", last: "$201.76", net: "+$1.02", pct: "+0.02%", up: true },
                                        { sym: "RKML", last: "$37.03", net: "-$0.59", pct: "-0.31%", up: false },
                                    ].map(({ sym, last, net, pct, up }) => (
                                        <tr
                                            key={sym}
                                            className={`border-b border-gray-700 hover:bg-gray-700 cursor-pointer`}
                                        >
                                            <td className="py-1">{sym}</td>
                                            <td className="py-1 text-right">{last}</td>
                                            <td className={`py-1 text-right ${up ? "text-green-400" : "text-red-500"}`}>{net}</td>
                                            <td className={`py-1 text-right ${up ? "text-green-400" : "text-red-500"}`}>{pct}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </aside>

                    {/* Center Panel */}
                    <section className="flex-1 bg-gray-900 p-4 flex flex-col">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-3">
                            <div>
                                <div className="font-semibold text-green-400">
                                    HMNI $183.86 ▲ $3.65 (+0.36)
                                </div>
                                <div className="text-sm text-gray-400">
                                    O 181.21 H 184.03 L 180.05 C 182.34 V 269.38k
                                </div>
                            </div>
                            <div className="flex space-x-2 text-xs text-gray-400">
                                {["1D", "1W", "1M", "3M", "YTD", "1Y", "5Y", "All"].map((interval) => (
                                    <button
                                        key={interval}
                                        className="px-2 py-1 rounded hover:bg-gray-700"
                                        title={`Interval: ${interval}`}
                                    >
                                        {interval}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Chart Placeholder */}
                        <div className="flex-1 bg-gray-800 rounded-md border border-gray-700 flex flex-col">
                            <div className="flex-1 flex justify-center items-center text-gray-500 italic select-none">
                                Chart goes here
                            </div>
                            <div className="h-20 bg-gray-700 border-t border-gray-600">Volume Bars</div>
                        </div>

                        {/* Options Table */}
                        <div className="mt-4 overflow-x-auto text-xs text-gray-300">
                            <table className="w-full border-collapse border border-gray-700">
                                <thead>
                                    <tr className="bg-gray-800">
                                        <th className="border border-gray-700 px-2 py-1">Delta</th>
                                        <th className="border border-gray-700 px-2 py-1">OI</th>
                                        <th className="border border-gray-700 px-2 py-1">Volume</th>
                                        <th className="border border-gray-700 px-2 py-1">IV</th>
                                        <th className="border border-gray-700 px-2 py-1">Low</th>
                                        <th className="border border-gray-700 px-2 py-1">High</th>
                                        <th className="border border-gray-700 px-2 py-1">Bid</th>
                                        <th className="border border-gray-700 px-2 py-1">Ask</th>
                                        <th className="border border-gray-700 px-2 py-1">Strike</th>
                                        <th className="border border-gray-700 px-2 py-1">Bid</th>
                                        <th className="border border-gray-700 px-2 py-1">Ask</th>
                                        <th className="border border-gray-700 px-2 py-1">Delta</th>
                                        <th className="border border-gray-700 px-2 py-1">OI</th>
                                        <th className="border border-gray-700 px-2 py-1">Volume</th>
                                        <th className="border border-gray-700 px-2 py-1">IV</th>
                                        <th className="border border-gray-700 px-2 py-1">Change%</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Dummy rows */}
                                    {[170, 175, 180, 185, 190, 195].map((strike) => (
                                        <tr key={strike} className="even:bg-gray-800">
                                            <td className="border border-gray-700 px-1 text-center">0.68</td>
                                            <td className="border border-gray-700 px-1 text-center">375</td>
                                            <td className="border border-gray-700 px-1 text-center">1814</td>
                                            <td className="border border-gray-700 px-1 text-center">8.73%</td>
                                            <td className="border border-gray-700 px-1 text-center">174.32</td>
                                            <td className="border border-gray-700 px-1 text-center">185.43</td>
                                            <td className="border border-gray-700 px-1 text-center text-red-500">$2.12</td>
                                            <td className="border border-gray-700 px-1 text-center text-green-400">$2.59</td>
                                            <td className="border border-gray-700 px-1 text-center">${strike}</td>
                                            <td className="border border-gray-700 px-1 text-center text-red-500">$0.01</td>
                                            <td className="border border-gray-700 px-1 text-center text-yellow-400">$0.02</td>
                                            <td className="border border-gray-700 px-1 text-center">0.68</td>
                                            <td className="border border-gray-700 px-1 text-center">375</td>
                                            <td className="border border-gray-700 px-1 text-center">1814</td>
                                            <td className="border border-gray-700 px-1 text-center">8.73%</td>
                                            <td className="border border-gray-700 px-1 text-center">23.95%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Right Panel */}
                    <aside className="w-80 bg-gray-800 p-4 flex flex-col overflow-y-auto">
                        {/* Positions */}
                        <div className="mb-6">
                            <h3 className="font-semibold text-lg mb-3">Positions</h3>
                            <table className="text-xs w-full">
                                <thead className="text-gray-400 border-b border-gray-700">
                                    <tr>
                                        <th className="text-left pb-2">Symbol</th>
                                        <th className="text-right pb-2">Qty</th>
                                        <th className="text-right pb-2">Mkt val</th>
                                        <th className="text-right pb-2">Day ret.</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { sym: "AAPM", qty: 1.031, val: "$139.91", ret: "+$2.01", up: true },
                                        { sym: "SFFT", qty: 11.43, val: "$5,439.91", ret: "-$237", up: false },
                                        { sym: "HMNI 10/17 $195 Call", qty: 2, val: "$10,439.91", ret: "+$532", up: true },
                                        { sym: "HMNI", qty: 2.04, val: "$10,439.91", ret: "+$532", up: true },
                                        { sym: "LLAB", qty: 2.04, val: "$439.91", ret: "+$12.0", up: true },
                                        { sym: "EEPO 10/19 $456 Put", qty: 1, val: "$10,439.91", ret: "+$532", up: true },
                                        { sym: "RALI Call Credit Spread", qty: 1, val: "$439.91", ret: "+$20.0", up: true },
                                        { sym: "ICCI", qty: 3.56, val: "$885.35", ret: "-$62.0", up: false },
                                        { sym: "STO", qty: 44.58, val: "$9,439.91", ret: "-$188.0", up: false },
                                    ].map(({ sym, qty, val, ret, up }) => (
                                        <tr
                                            key={sym}
                                            className={`border-b border-gray-700 hover:bg-gray-700 cursor-pointer`}
                                        >
                                            <td className="py-1">{sym}</td>
                                            <td className="py-1 text-right">{qty}</td>
                                            <td className="py-1 text-right">{val}</td>
                                            <td className={`py-1 text-right ${up ? "text-green-400" : "text-red-500"}`}>
                                                {ret}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Recent Orders */}
                        <div>
                            <h3 className="font-semibold text-lg mb-3">Recent orders</h3>
                            <table className="text-xs w-full">
                                <thead className="text-gray-400 border-b border-gray-700">
                                    <tr>
                                        <th className="text-left pb-2">Symbol</th>
                                        <th className="text-left pb-2">Status</th>
                                        <th className="text-left pb-2">Side</th>
                                        <th className="text-left pb-2">Type</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { sym: "LLAB", status: "Working", side: "Sell", type: "Market", statusColor: "gray" },
                                        { sym: "HMNI", status: "Filled", side: "Buy", type: "Market", statusColor: "green" },
                                        { sym: "SFFT Call Debit Spread", status: "Filled", side: "Sell", type: "Limit", statusColor: "green" },
                                        { sym: "EAIT", status: "Canceled", side: "Sell", type: "Stop market", statusColor: "red" },
                                        { sym: "ICCI", status: "Filled", side: "Buy", type: "Stop market", statusColor: "green" },
                                        { sym: "HMNI", status: "Filled", side: "Buy", type: "Limit", statusColor: "green" },
                                        { sym: "HMNI", status: "Canceled", side: "Sell", type: "Stop market", statusColor: "red" },
                                    ].map(({ sym, status, side, type, statusColor }) => (
                                        <tr
                                            key={sym + status}
                                            className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer"
                                        >
                                            <td className="py-1">{sym}</td>
                                            <td className={`py-1`}>
                                                <span
                                                    className={`px-2 py-0.5 rounded text-xs font-semibold ${statusColor === "green"
                                                        ? "bg-green-700 text-green-300"
                                                        : statusColor === "red"
                                                            ? "bg-red-700 text-red-300"
                                                            : "bg-gray-700 text-gray-300"
                                                        }`}
                                                >
                                                    {status}
                                                </span>
                                            </td>
                                            <td className={`py-1 ${side === "Buy" ? "text-green-400" : "text-red-400"}`}>
                                                {side}
                                            </td>
                                            <td className="py-1">{type}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </aside>
                </main>
            </div>





            <FloatingExtensionUI />
        </>
    )
}

export default SampleDashboard
