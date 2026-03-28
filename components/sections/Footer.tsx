import Link from "next/link";
import { Instagram, Twitter, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative z-10 border-t border-white/10 bg-[#0A0A0A]/80 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold font-[family-name:var(--font-montserrat)]">
                            <span className="text-white">Moon</span>
                            <span className="text-[#00AEEF]">Bar</span>
                        </Link>
                        <p className="text-gray-400 mt-4 max-w-sm">
                            Premium cosmic food & beverage experiences. Serving stellar flavors under the moonlight since 2024.
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a href="#" className="p-2 glass rounded-full hover:border-[#00AEEF]/50 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 glass rounded-full hover:border-[#00AEEF]/50 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link href="/menu" className="hover:text-[#00AEEF] transition-colors">Menu</Link></li>
                            <li><Link href="/#about" className="hover:text-[#00AEEF] transition-colors">Our Story</Link></li>
                            <li><Link href="/#gallery" className="hover:text-[#00AEEF] transition-colors">Gallery</Link></li>
                            <li><Link href="/admin/login" className="hover:text-[#00AEEF] transition-colors">Admin</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Contact</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-[#00AEEF]" />
                                Bandra West, Mumbai
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-[#00AEEF]" />
                                +91 99239 971346
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
                    © 2024 Moon Bar. All rights reserved. Fuel Your Night 🌕
                </div>
            </div>
        </footer>
    );
}