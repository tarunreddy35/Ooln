import React from 'react'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
    { time: "9:00", value: 40 },
    { time: "10:00", value: 45 },
    { time: "11:00", value: 50 },
    { time: "12:00", value: 80 },
    { time: "13:00", value: 70 },
    { time: "14:00", value: 60 },
    { time: "15:00", value: 55 },
];


const PerformanceView = () => {
    return (
        <>
            <div className="bg-[#08080a] rounded-2xl p-6 w-full max-w-4xl 
            bg-gradient-to-b from-white/5 to-black/10
  backdrop-blur-md border-r-2 border-t-2 border-b-2 border-l-2 border-white/10
  relative shadow-[inset_1px_-1px_1px_rgba(255,255,255,0.1)] h-screen-10  rounded-2xl
            ">
                <h2 className="text-lg font-semibold mb-4">Performance Tracker</h2>

                <div className="w-full h-80  rounded-md flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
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

                <div className="mt-6 flex items-center justify-end">
                    <div className="space-x-2 text-xs">
                        <button className="px-3 py-1 bg-[#2a2a2a] text-white rounded-md">Day</button>
                        <button className="px-3 py-1 bg-[#1a1a1a] text-gray-400 rounded-md">Month</button>
                        <button className="px-3 py-1 bg-[#1a1a1a] text-gray-400 rounded-md">Year</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PerformanceView
