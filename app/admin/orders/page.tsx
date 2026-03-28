"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MoreVertical } from "lucide-react";

const mockOrders = [
    { id: "MB001", customer: "Arjun Mehta", items: 3, total: 840, status: "preparing", time: "5 mins ago" },
    { id: "MB002", customer: "Priya Sharma", items: 2, total: 560, status: "pending", time: "12 mins ago" },
    { id: "MB003", customer: "Rahul Verma", items: 4, total: 1200, status: "delivered", time: "1 hour ago" },
    { id: "MB004", customer: "Sneha Patel", items: 1, total: 320, status: "ready", time: "15 mins ago" },
];

const statusColors = {
    pending: "bg-yellow-500/20 text-yellow-500",
    preparing: "bg-blue-500/20 text-blue-500",
    ready: "bg-purple-500/20 text-purple-500",
    delivered: "bg-green-500/20 text-green-500",
};

export default function OrdersPage() {
    const [filter, setFilter] = useState("all");

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Orders</h1>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:border-[#00AEEF] outline-none"
                        />
                    </div>
                    <button className="p-2 glass border border-white/10 rounded-lg hover:border-[#00AEEF]/50">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="glass rounded-xl border border-white/5 overflow-hidden">
                <table className="w-full">
                    <thead className="border-b border-white/10 bg-white/5">
                        <tr>
                            <th className="text-left p-4 font-semibold text-gray-400">Order ID</th>
                            <th className="text-left p-4 font-semibold text-gray-400">Customer</th>
                            <th className="text-left p-4 font-semibold text-gray-400">Items</th>
                            <th className="text-left p-4 font-semibold text-gray-400">Total</th>
                            <th className="text-left p-4 font-semibold text-gray-400">Status</th>
                            <th className="text-left p-4 font-semibold text-gray-400">Time</th>
                            <th className="text-left p-4 font-semibold text-gray-400">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockOrders.map((order) => (
                            <motion.tr
                                key={order.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="border-b border-white/5 hover:bg-white/5 transition-colors"
                            >
                                <td className="p-4 font-mono text-[#00AEEF]">{order.id}</td>
                                <td className="p-4">{order.customer}</td>
                                <td className="p-4">{order.items} items</td>
                                <td className="p-4 font-semibold">₹{order.total}</td>
                                <td className="p-4">
                                    <select
                                        value={order.status}
                                        className={`px-3 py-1 rounded-full text-xs font-semibold border-0 outline-none cursor-pointer ${statusColors[order.status as keyof typeof statusColors]}`}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="preparing">Preparing</option>
                                        <option value="ready">Ready</option>
                                        <option value="delivered">Delivered</option>
                                    </select>
                                </td>
                                <td className="p-4 text-gray-500 text-sm">{order.time}</td>
                                <td className="p-4">
                                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                        <MoreVertical className="w-4 h-4" />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}