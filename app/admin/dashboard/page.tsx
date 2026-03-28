"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, ShoppingBag, DollarSign } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const salesData = [
    { name: "Mon", sales: 4000 },
    { name: "Tue", sales: 3000 },
    { name: "Wed", sales: 5000 },
    { name: "Thu", sales: 4500 },
    { name: "Fri", sales: 6000 },
    { name: "Sat", sales: 8000 },
    { name: "Sun", sales: 7500 },
];

const orderData = [
    { name: "Smoothies", orders: 120 },
    { name: "Milkshakes", orders: 85 },
    { name: "Bowls", orders: 65 },
    { name: "Sandwiches", orders: 45 },
];

const stats = [
    { label: "Total Revenue", value: "₹2.4L", change: "+12%", icon: DollarSign },
    { label: "Orders Today", value: "48", change: "+8%", icon: ShoppingBag },
    { label: "Active Users", value: "1.2K", change: "+24%", icon: Users },
    { label: "Avg. Order", value: "₹380", change: "+5%", icon: TrendingUp },
];

export default function Dashboard() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-6 rounded-xl border border-white/5"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-[#00AEEF]/10 rounded-lg">
                                    <Icon className="w-6 h-6 text-[#00AEEF]" />
                                </div>
                                <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
                            </div>
                            <p className="text-gray-400 text-sm">{stat.label}</p>
                            <p className="text-2xl font-bold mt-1">{stat.value}</p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-8">
                <div className="glass p-6 rounded-xl border border-white/5">
                    <h2 className="text-lg font-bold mb-6">Revenue Trend</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#666" />
                                <YAxis stroke="#666" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0A0A0A', border: '1px solid #333' }}
                                    itemStyle={{ color: '#00AEEF' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#00AEEF"
                                    strokeWidth={2}
                                    dot={{ fill: '#00AEEF' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass p-6 rounded-xl border border-white/5">
                    <h2 className="text-lg font-bold mb-6">Popular Categories</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={orderData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#666" />
                                <YAxis stroke="#666" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0A0A0A', border: '1px solid #333' }}
                                    itemStyle={{ color: '#00AEEF' }}
                                />
                                <Bar dataKey="orders" fill="#00AEEF" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}