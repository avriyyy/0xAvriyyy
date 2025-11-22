"use client";

"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-6 py-4 glass m-4 rounded-2xl"
        >
            <div className="text-xl font-bold text-red-500 tracking-wider">
                0xAvriyyy
            </div>
            {/* Links removed as requested */}
        </motion.nav>
    );
}
