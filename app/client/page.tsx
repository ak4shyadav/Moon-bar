"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Instagram, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { menuItems, testimonials } from "@/lib/data";

export default function Home() {
    const featuredItems = menuItems.slice(0, 4);

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/50 via-[#0A0A0A] to-[#0A0A0A]" />

                {/* Animated Moon */}
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-20 right-10 w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 opacity-20 blur-sm"
                >
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00AEEF]/20 to-transparent" />
                </motion.div>

                <div className="relative z-10 max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-2 rounded-full glass text-[#00AEEF] text-sm font-medium mb-6 border border-[#00AEEF]/30">
                            ✨ Now Open in Mumbai
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
                    >
                        Fuel Your{" "}
                        <span className="text-gradient">Night</span>
                        <span className="inline-block ml-2 animate-pulse">🌕</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto"
                    >
                        Cosmic flavors. Premium ingredients. An experience that's out of this world.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link
                            href="/menu"
                            className="group relative px-8 py-4 bg-[#00AEEF] text-black font-bold rounded-full overflow-hidden transition-transform hover:scale-105"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Order Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </Link>
                        <Link
                            href="#about"
                            className="px-8 py-4 glass text-white font-semibold rounded-full border border-white/20 hover:border-[#00AEEF]/50 transition-colors"
                        >
                            Our Story
                        </Link>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
                >
                    <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-2 bg-[#00AEEF] rounded-full" />
                    </div>
                </motion.div>
            </section>

            {/* Featured Products */}
            <section className="py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Stellar Selection</h2>
                        <p className="text-gray-400">Handcrafted cosmic creations</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="group relative glass rounded-2xl overflow-hidden border border-white/5 hover:border-[#00AEEF]/30 transition-all duration-300"
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                    <div className="absolute top-3 right-3 bg-[#00AEEF] text-black text-xs font-bold px-2 py-1 rounded-full">
                                        ₹{item.price}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold mb-2 group-hover:text-[#00AEEF] transition-colors">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
                                    <Link
                                        href="/menu"
                                        className="text-[#00AEEF] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
                                    >
                                        View Menu <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Story */}
            <section id="about" className="py-24 px-4 relative">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden neon-border">
                            <Image
                                src="https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=800&auto=format&fit=crop"
                                alt="Moon Bar Truck"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 glass p-6 rounded-xl border border-[#00AEEF]/30">
                            <p className="text-3xl font-bold text-[#00AEEF]">50K+</p>
                            <p className="text-sm text-gray-400">Happy Astronauts</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[#E6C27A] font-semibold tracking-wider uppercase text-sm">Our Story</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">Born Under the Moonlight</h2>
                        <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                            What started as a midnight craving under Mumbai's starlit sky has evolved into a cosmic culinary journey. Moon Bar isn't just a food truck—it's a portal to flavors that transcend the ordinary.
                        </p>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Every dish is crafted with premium ingredients, inspired by the mystery of the cosmos and the comfort of late-night indulgence. We don't just serve food; we serve experiences that are truly out of this world.
                        </p>
                        <div className="flex gap-8">
                            <div>
                                <p className="text-3xl font-bold text-[#00AEEF]">15+</p>
                                <p className="text-gray-500 text-sm">Cosmic Creations</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-[#E6C27A]">4.9</p>
                                <p className="text-gray-500 text-sm">Star Rating</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Instagram Gallery */}
            <section id="gallery" className="py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-2">Cosmic Moments</h2>
                            <p className="text-gray-400">Follow our journey @moonbar</p>
                        </div>
                        <Link
                            href="https://instagram.com"
                            target="_blank"
                            className="hidden md:flex items-center gap-2 text-[#00AEEF] hover:text-[#E6C27A] transition-colors"
                        >
                            <Instagram className="w-5 h-5" />
                            <span>View Gallery</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                className="aspect-square relative rounded-xl overflow-hidden group cursor-pointer"
                            >
                                <Image
                                    src={`https://images.unsplash.com/photo-${i % 2 === 0 ? '1553530979-7ee52a2670c4' : '1572490122747-3968b75cc699'}?w=600&auto=format&fit=crop`}
                                    alt="Gallery"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Instagram className="w-8 h-8 text-white" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 px-4 bg-[#0D1B2A]/30">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16">Stellar Reviews</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((review, index) => (
                            <motion.div
                                key={review.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass p-8 rounded-2xl border border-white/5 relative"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-[#E6C27A] text-[#E6C27A]" />
                                    ))}
                                </div>
                                <p className="text-gray-300 mb-6 italic">"{review.content}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full overflow-hidden relative">
                                        <Image src={review.image} alt={review.name} fill className="object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-bold">{review.name}</p>
                                        <p className="text-sm text-gray-500">{review.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location CTA */}
            <section className="py-24 px-4">
                <div className="max-w-4xl mx-auto glass rounded-3xl p-12 text-center border border-[#00AEEF]/20 neon-glow">
                    <MapPin className="w-12 h-12 text-[#00AEEF] mx-auto mb-6" />
                    <h2 className="text-4xl font-bold mb-4">Find Us in the Cosmos</h2>
                    <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                        Currently orbiting Bandra West, Mumbai. Come find our glowing blue truck under the stars.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-3 bg-[#00AEEF] text-black font-bold rounded-full hover:bg-[#00AEEF]/90 transition-colors">
                            Get Directions
                        </button>
                        <button className="px-8 py-3 glass border border-white/20 rounded-full hover:border-[#00AEEF]/50 transition-colors">
                            View Schedule
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}