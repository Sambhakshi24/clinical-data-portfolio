"use client"

import { motion } from "framer-motion"

export function ECGAnimation() {
    // A stylized ECG pattern: P-QRS-T complex repeating
    // M0,50: Start
    // L20,50: Flat
    // L25,45 L30,50: P wave
    // L35,50: Flat
    // L40,50 L45,80 L50,10 L55,90 L60,50: QRS Complex (Deep Q, High R, Deep S)
    // L65,50: St segment
    // L75,35 L85,50: T wave
    // L100,50: End/Flat
    const path = "M0,50 L20,50 L25,45 L30,50 L35,50 L40,50 L42,60 L45,10 L48,80 L50,50 L60,50 L70,40 L80,50 L100,50"

    return (
        <div className="w-full h-full relative flex items-center justify-center opacity-30">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path
                    d={path}
                    fill="transparent"
                    strokeWidth="0.5"
                    stroke="currentColor"
                    className="text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]"
                    initial={{ pathLength: 0, opacity: 0, x: -100 }}
                    animate={{ pathLength: 1, opacity: 1, x: 0 }}
                    transition={{
                        duration: 2,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                />
                {/* Second line for continuous effect */}
                <motion.path
                    d={path}
                    fill="transparent"
                    strokeWidth="0.5"
                    stroke="currentColor"
                    className="text-primary/50"
                    initial={{ pathLength: 0, opacity: 0, x: -100 }}
                    animate={{ pathLength: 1, opacity: 1, x: 0 }}
                    transition={{
                        duration: 2,
                        ease: "linear",
                        repeat: Infinity,
                        delay: 1
                    }}
                />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        </div>
    )
}
