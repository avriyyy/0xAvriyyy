"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ContactModal from "@/components/ui/ContactModal";

export default function Hero() {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[100px] -z-10 animate-pulse" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10 max-w-3xl"
            >
                <h2 className="text-red-500 font-medium tracking-widest mb-4 uppercase text-sm">
                    Web3 & Blockchain Enthusiast
                </h2>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                    Building the <br />
                    <span className="text-red-600 text-glow">Decentralized</span> Future
                </h1>
                <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                    Hi, I'm <span className="text-white font-semibold">0xAvriyyy</span>.
                    I craft immersive web experiences and explore the frontiers of blockchain technology.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={() => {
                            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full transition-all active:scale-95"
                    >
                        View Projects
                    </button>
                    <button
                        onClick={() => setIsContactOpen(true)}
                        className="px-8 py-3 border border-white/10 bg-white/5 backdrop-blur-sm rounded-full text-white font-medium hover:bg-white/10 transition-all"
                    >
                        Contact Me
                    </button>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-1 bg-red-500 rounded-full"
                    />
                </div>
            </motion.div>

            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </section>
    );
}
