"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function GlowCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("mousemove", updateMousePosition);

        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
        };
    }, []);

    return (
        <motion.div
            className="fixed pointer-events-none z-50 w-64 h-64 rounded-full bg-[#00AEEF]/10 blur-3xl"
            animate={{
                x: mousePosition.x - 128,
                y: mousePosition.y - 128,
            }}
            transition={{
                type: "spring",
                damping: 30,
                stiffness: 200,
                mass: 0.5,
            }}
        />
    );
}