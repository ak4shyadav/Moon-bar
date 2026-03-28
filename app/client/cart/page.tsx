"use client";

import { motion } from "framer-motion";
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/store";

export default function CartPage() {
    const { items, updateQuantity, removeItem, total, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="min-h-screen pt-32 pb-12 px-4 flex items-center justify-center">
                <div className="text-center">
                    <ShoppingBag className="w-24 h-24 text-gray-600 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-4">Your cosmic cart is empty</h2>
                    <p className="text-gray-400 mb-8">Explore our menu and discover stellar flavors</p>
                    <Link
                        href="/menu"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-[#00AEEF] text-black font-bold rounded-full hover:scale-105 transition-transform"
                    >
                        Explore Menu <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold mb-8">Your Order</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="glass p-4 rounded-xl flex gap-4 border border-white/5"
                            >
                                <div className="w-24 h-24 rounded-lg overflow-hidden relative flex-shrink-0">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-lg">{item.name}</h3>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-gray-500 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <p className="text-gray-400 text-sm mb-3">₹{item.price}</p>

                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                                            className="w-8 h-8 rounded-full glass flex items-center justify-center hover:border-[#00AEEF]/50"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="font-semibold w-8 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 rounded-full glass flex items-center justify-center hover:border-[#00AEEF]/50"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="font-bold text-lg">₹{item.price * item.quantity}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="glass rounded-2xl p-6 border border-white/5 sticky top-24">
                            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-400">
                                    <span>Subtotal</span>
                                    <span>₹{total}</span>
                                </div>
                                <div className="flex justify-between text-gray-400">
                                    <span>Tax (5%)</span>
                                    <span>₹{Math.round(total * 0.05)}</span>
                                </div>
                                <div className="h-px bg-white/10" />
                                <div className="flex justify-between text-xl font-bold">
                                    <span>Total</span>
                                    <span className="text-[#00AEEF]">₹{Math.round(total * 1.05)}</span>
                                </div>
                            </div>

                            <Link
                                href="/checkout"
                                className="w-full py-4 bg-[#00AEEF] text-black font-bold rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-transform mb-4"
                            >
                                Checkout <ArrowRight className="w-5 h-5" />
                            </Link>

                            <button
                                onClick={clearCart}
                                className="w-full py-3 text-gray-500 text-sm hover:text-white transition-colors"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}