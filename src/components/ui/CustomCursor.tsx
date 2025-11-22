"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, animate } from "framer-motion";

export default function CustomCursor() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation for mouse movement
    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Motion values for the gradient animation
    const rotate = useMotionValue(0);
    const scale = useMotionValue(1);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener("mousemove", updateMousePosition);

        // Start continuous animations for "moving" effect
        const rotateAnimation = animate(rotate, 360, {
            duration: 10,
            repeat: Infinity,
            ease: "linear",
        });

        const scaleAnimation = animate(scale, [1, 1.2, 1], {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
        });

        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
            rotateAnimation.stop();
            scaleAnimation.stop();
        };
    }, [mouseX, mouseY, rotate, scale]);

    const gradient = useMotionTemplate`radial-gradient(
    600px circle at ${springX}px ${springY}px,
    rgba(139, 0, 0, 0.10),
    rgba(80, 0, 0, 0.05) 40%,
    transparent 80%
  )`;

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
            style={{
                background: gradient,
                // Add a subtle secondary moving gradient for the "moving" feel
                backgroundImage: useMotionTemplate`
          radial-gradient(
            400px circle at ${springX}px ${springY}px,
            rgba(255, 50, 50, 0.03),
            transparent 60%
          )
        `,
            }}
        >
            {/* Optional: Extra animated layer for more "movement" */}
            <motion.div
                className="absolute inset-0 opacity-30"
                style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(100,0,0,0.1), transparent)",
                    rotate: rotate,
                    scale: scale,
                    x: springX, // Parallax-like effect
                    y: springY,
                }}
            />
        </motion.div>
    );
}
