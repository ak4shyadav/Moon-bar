"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Wallet, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/store";

export default function CheckoutPage() {
    const router = useRouter();
    const { items, total, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "cod">("card");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setIsComplete(true);
        clearCart();

        // Redirect after showing success
        setTimeout(() => {
            router.push("/");
        }, 3000);
    };

    if (isComplete) {
        return (
            <div className="min-h-screen pt-32 pb-12 px-4 flex items-center justify-center">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center glass p-12 rounded-3xl border border-[#00AEEF]/30 neon-glow"
                >
                    <div className="w-20 h-20 bg-[#00AEEF] rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="w-10 h-10 text-black" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Order Confirmed!</h2>
                    <p className="text-gray-400 mb-2">Your cosmic feast is being prepared</p>
                    <p className="text-[#00AEEF] font-semibold">Order #MB{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                <Link href="/cart" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8">
                    <ArrowLeft className="w-5 h-5" /> Back to Cart
                </Link>

                <h1 className="text-4xl font-bold mb-8">Checkout</h1>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="glass p-6 rounded-2xl border border-white/5">
                            <h2 className="text-xl font-bold mb-4">Contact Details</h2>
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none transition-colors"
                                />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none transition-colors"
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="glass p-6 rounded-2xl border border-white/5">
                            <h2 className="text-xl font-bold mb-4">Delivery Address</h2>
                            <textarea
                                placeholder="Complete address with landmark..."
                                required
                                rows={3}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none transition-colors resize-none"
                            />
                        </div>

                        <div className="glass p-6 rounded-2xl border border-white/5">
                            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                            <div className="space-y-3">
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("card")}
                                    className={`w-full p-4 rounded-lg border flex items-center gap-3 transition-all ${paymentMethod === "card" ? "border-[#00AEEF] bg-[#00AEEF]/10" : "border-white/10"
                                        }`}
                                >
                                    <CreditCard className="w-5 h-5" />
                                    <span>Card / UPI (Razorpay)</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("cod")}
                                    className={`w-full p-4 rounded-lg border flex items-center gap-3 transition-all ${paymentMethod === "cod" ? "border-[#00AEEF] bg-[#00AEEF]/10" : "border-white/10"
                                        }`}
                                >
                                    <Wallet className="w-5 h-5" />
                                    <span>Cash on Delivery</span>
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full py-4 bg-[#00AEEF] text-black font-bold rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? "Processing..." : `Pay ₹${Math.round(total * 1.05)}`}
                        </button>
                    </form>

                    {/* Summary */}
                    <div className="glass p-6 rounded-2xl border border-white/5 h-fit">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-gray-400">{item.quantity}x {item.name}</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>
                        <div className="h-px bg-white/10 mb-4" />
                        <div className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span className="text-[#00AEEF]">₹{Math.round(total * 1.05)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}