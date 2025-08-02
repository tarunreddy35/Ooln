import React from "react";
import {
    PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart,
    Line,
    CartesianGrid,
} from "recharts";
import PerformanceView from "./PerformanceView";

const pieData = [
    { name: "Bullish", value: 54.5, color: "#3b82f6" },
    { name: "Bearish", value: 27.3, color: "#6366f1" },
    { name: "Neutral", value: 18.2, color: "#60a5fa" },
];

const barData = [
    { day: "Mon", missed: 10, captured: 6 },
    { day: "Tues", missed: 17, captured: 4 },
    { day: "Wed", missed: 14, captured: 7 },
    { day: "Thurs", missed: 20, captured: 5 },
    { day: "Fri", missed: 3, captured: 1 },
    { day: "Sat", missed: 8, captured: 4 },
    { day: "Sun", missed: 15, captured: 8 },
];


const data = [
    { time: "9:00", value: 40 },
    { time: "10:00", value: 45 },
    { time: "11:00", value: 50 },
    { time: "12:00", value: 80 },
    { time: "13:00", value: 70 },
    { time: "14:00", value: 60 },
    { time: "15:00", value: 55 },
];



const SummaryView: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-6 max-w-full pe-24 auto-rows-auto w-full">

            <div className="space-y-6">

                <div className="bg-[#08080a] rounded-2xl p-6 w-full max-w-4xl 
            bg-gradient-to-b from-white/5 to-black/10
  backdrop-blur-md border-r-2 border-t-2 border-b-2 border-l-2 border-white/10
  relative shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)] h-screen-10  rounded-2xl
            ">
                    <h3 className="text-lg font-semibold">Account Summary</h3>
                    <div>
                        <p className="text-sm text-gray-400">Portfolio Value:</p>
                        <p className="text-xl font-semibold text-green-500">$125,930.64 ▲ 12.85%</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Account Type:</p>
                        <p className="text-md">Margin – Active Trading</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Trading Style:</p>
                        <p className="text-md">Short-Term Options (ODTE / Weekly)</p>
                    </div>
                </div>

                <div className="bg-[#08080a] rounded-2xl p-6 w-full max-w-4xl 
            bg-gradient-to-b from-white/5 to-black/10
  backdrop-blur-md border-r-2 border-t-2 border-b-2 border-l-2 border-white/10
  relative shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)] h-screen-10  rounded-2xl
            ">
                    <h3 className="text-lg font-semibold mb-2">Missed vs. Captured setups</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={barData}>
                            <XAxis dataKey="day" stroke="#888" />
                            <YAxis stroke="#888" />
                            <Tooltip
                                contentStyle={{ backgroundColor: "#222", border: "none" }}
                                labelStyle={{ color: "#999" }}
                                itemStyle={{ color: "#fff" }}
                            />
                            <Bar dataKey="missed" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="captured" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="mt-4 text-sm text-gray-300 space-y-1">
                        <p> <span className="text-green-500 text-lg">✓</span> You caught 1 of 3 high-probability setups today</p>
                        <p><span className="text-red-500 text-lg">✗</span> You skipped a clean A+ breakdown at 9:34 AM</p>
                        <p>💰 $340 potential on the table</p>
                    </div>
                </div>

            </div>


            <div className="space-y-6">


                <div className="bg-[#08080a] rounded-2xl p-6 w-full max-w-4xl 
            bg-gradient-to-b from-white/5 to-black/10
  backdrop-blur-md border-r-2 border-t-2 border-b-2 border-l-2 border-white/10
  relative shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)] h-screen-10  rounded-2xl
            ">
                    <h3 className="text-lg font-semibold mb-2">Missed Direction During Trading</h3>
                    <ResponsiveContainer width="100%" height={120}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                outerRadius={60}
                                dataKey="value"
                                labelLine={false}
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <ul className="text-sm text-gray-300 mt-4 space-y-1">
                        <li> <span className="text-green-500 text-lg">✓</span> You read the market well – your eyes are on the right setups.</li>
                        <li><span className="text-red-500 text-lg">✗</span> Fear’s creeping in, causing you to fade or freeze.</li>
                        <li>⏳ Pause for a 5-sec bias check. Ask: Am I with the trend?</li>
                    </ul>
                </div>




                <div className="bg-[#08080a] rounded-2xl p-6 w-full max-w-4xl 
            bg-gradient-to-b from-white/5 to-black/10
  backdrop-blur-md border-r-2 border-t-2 border-b-2 border-l-2 border-white/10
  relative shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)] h-screen-10  rounded-2xl
            ">
                    <h2 className="text-lg font-semibold mb-4">Performance Tracker</h2>

                    <div className="w-full   rounded-md flex items-center justify-center">
                        <ResponsiveContainer width="100%" height={170}>
                            <LineChart data={data}>
                                <CartesianGrid stroke="#2a2a2a" strokeDasharray="3 3" />
                                <XAxis
                                    dataKey="time"
                                    stroke="#888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    domain={[0, 100]}
                                    ticks={[0, 25, 50, 75, 100]}
                                    stroke="#888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#222", border: "none" }}
                                    labelStyle={{ color: "#999" }}
                                    itemStyle={{ color: "#fff" }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-6 space-y-2 text-sm text-gray-300">
                        <div className="flex items-start gap-2">
                            <span className="text-green-500 text-lg">✓</span>
                            <p>
                                <strong>Afternoon = Money.</strong> Most profits came after noon – lean into that
                                window.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="text-red-500 text-lg">✗</span>
                            <p>
                                <strong>Morning kills vibe.</strong> Losses stack post-breakfast – maybe skip it.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="text-blue-400 text-lg">🧪</span>
                            <p>
                                <strong>Don't babysit trades.</strong> Long holds = dead money. Be sharper on exits.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default SummaryView;
