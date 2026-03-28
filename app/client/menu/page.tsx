"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ShoppingBag, Filter } from "lucide-react";
import Image from "next/image";
import { menuItems, MenuItem } from "@/lib/data";
import { useCart } from "@/lib/store";

const categories = [
    { id: "all", label: "All Items" },
    { id: "smoothies", label: "Smoothies" },
    { id: "milkshakes", label: "Milkshakes" },
    { id: "juices", label: "Juices" },
    { id: "omelettes", label: "Omelettes" },
    { id: "sandwiches", label: "Sandwiches" },
    { id: "bowls", label: "Bowls" },
];

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const { addItem, items } = useCart();

    const filteredItems = activeCategory === "all"
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    const handleAddToCart = (item: MenuItem) => {
        addItem({ ...item, quantity: 1 });
    };

    const getItemQuantity = (id: string) => {
        const cartItem = items.find(item => item.id === id);
        return cartItem?.quantity || 0;
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold mb-4"
                    >
                        Cosmic <span className="text-gradient">Menu</span>
                    </motion.h1>
                    <p className="text-gray-400 text-lg">Premium fuel for your journey through the stars</p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat.id
                                    ? "bg-[#00AEEF] text-black"
                                    : "glass text-gray-300 hover:border-[#00AEEF]/50"
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="group glass rounded-2xl overflow-hidden border border-white/5 hover:border-[#00AEEF]/30 transition-all duration-300"
                            >
                                <div className="aspect-[4/3] relative overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                                    {/* Tags */}
                                    <div className="absolute top-3 left-3 flex gap-2">
                                        {item.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 bg-black/50 backdrop-blur-sm text-xs rounded-full border border-white/10"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Quick Add */}
                                    <div className="absolute bottom-3 right-3">
                                        <button
                                            onClick={() => handleAddToCart(item)}
                                            className="w-10 h-10 rounded-full bg-[#00AEEF] text-black flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-[#00AEEF]/30"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold group-hover:text-[#00AEEF] transition-colors">
                                            {item.name}
                                        </h3>
                                        <span className="text-[#00AEEF] font-bold">₹{item.price}</span>
                                    </div>

                                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                                        <span>{item.calories} kcal</span>
                                        <span>{item.prepTime} mins</span>
                                    </div>

                                    {getItemQuantity(item.id) > 0 ? (
                                        <div className="flex items-center justify-between bg-white/5 rounded-lg p-2">
                                            <span className="text-sm text-gray-300">
                                                {getItemQuantity(item.id)} in cart
                                            </span>
                                            <span className="text-[#00AEEF] text-sm font-semibold">
                                                Added ✓
                                            </span>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => handleAddToCart(item)}
                                            className="w-full py-3 rounded-lg border border-[#00AEEF]/30 text-[#00AEEF] font-semibold hover:bg-[#00AEEF]/10 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <ShoppingBag className="w-4 h-4" />
                                            Add to Cart
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}