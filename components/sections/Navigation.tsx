"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/lib/store";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const { items } = useCart();
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/menu", label: "Menu" },
        { href: "/#about", label: "Story" },
        { href: "/#gallery", label: "Gallery" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="text-2xl font-bold font-[family-name:var(--font-montserrat)]"
                        >
                            <span className="text-white">Moon</span>
                            <span className="text-[#00AEEF]">Bar</span>
                            <span className="ml-1 text-[#E6C27A]">🌕</span>
                        </motion.div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-gray-300 hover:text-[#00AEEF] transition-colors text-sm font-medium tracking-wide uppercase"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="/cart" className="relative group">
                            <ShoppingBag className="w-6 h-6 text-gray-300 group-hover:text-[#00AEEF] transition-colors" />
                            {itemCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-2 -right-2 bg-[#00AEEF] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                                >
                                    {itemCount}
                                </motion.span>
                            )}
                        </Link>
                        <Link
                            href="/admin/login"
                            className="p-2 rounded-full hover:bg-white/5 transition-colors"
                        >
                            <User className="w-6 h-6 text-gray-300 hover:text-[#00AEEF] transition-colors" />
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? (
                            <X className="w-6 h-6 text-[#00AEEF]" />
                        ) : (
                            <Menu className="w-6 h-6 text-white" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/5"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-lg font-medium text-gray-300 hover:text-[#00AEEF] transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-white/10 flex items-center space-x-6">
                                <Link href="/cart" className="flex items-center space-x-2 text-gray-300">
                                    <ShoppingBag className="w-5 h-5" />
                                    <span>Cart ({itemCount})</span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}