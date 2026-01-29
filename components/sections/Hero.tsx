"use client"

import { useEffect, useState } from 'react'; // Removed useRef as we use Framer Motion
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Activity, Database, Brain } from 'lucide-react';
import { Button } from "@/components/ui/button"; // Optional: Reuse if needed but matching source design first

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);

    // Particles state (client-side only to avoid hydration mismatch)
    const [particles, setParticles] = useState<Array<{ id: number, size: number, left: string, top: string, opacity: number }>>([]);

    useEffect(() => {
        setParticles(Array.from({ length: 30 }, (_, i) => ({
            id: i,
            size: Math.random() * 4 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2
        })));
    }, []);

    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
        >
            {/* Particle Background */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            left: p.left,
                            top: p.top,
                            background: p.id % 3 === 0 ? '#00F0FF' : p.id % 3 === 1 ? '#7000FF' : '#00FF9D',
                            boxShadow: `0 0 ${p.size * 2}px ${p.id % 3 === 0 ? '#00F0FF' : p.id % 3 === 1 ? '#7000FF' : '#00FF9D'}`
                        }}
                        animate={{
                            y: [0, Math.random() * 60 - 30],
                            x: [0, Math.random() * 40 - 20],
                            opacity: [p.opacity, p.opacity * 0.5, p.opacity]
                        }}
                        transition={{
                            duration: Math.random() * 3 + 3,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            {/* Gradient Orbs - Parallax Effect */}
            <motion.div style={{ y: y1 }} className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 glass-panel rounded-full mb-8"
                >
                    <Activity className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Clinical Intelligence Systems Online</span>
                </motion.div>

                {/* Main Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 font-heading"
                >
                    <span className="text-foreground">SAMEER</span>
                    <span className="gradient-text ml-4">BHAKSHI</span>
                </motion.h1>

                {/* ECG Line SVG */}
                <div className="relative h-16 mb-6">
                    <svg
                        className="w-full h-full"
                        viewBox="0 0 800 80"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <defs>
                            <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0" />
                                <stop offset="20%" stopColor="#00F0FF" stopOpacity="1" />
                                <stop offset="80%" stopColor="#00F0FF" stopOpacity="1" />
                                <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
                            </linearGradient>
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        <motion.path
                            d="M 0 40 L 100 40 L 120 40 L 140 10 L 160 70 L 180 40 L 200 40 L 220 40 L 240 40 L 260 15 L 280 65 L 300 40 L 320 40 L 340 40 L 360 40 L 380 20 L 400 60 L 420 40 L 440 40 L 460 40 L 480 40 L 500 25 L 520 55 L 540 40 L 560 40 L 580 40 L 600 40 L 620 30 L 640 50 L 660 40 L 680 40 L 700 40 L 720 40 L 740 35 L 760 45 L 780 40 L 800 40"
                            fill="none"
                            stroke="url(#ecgGradient)"
                            strokeWidth="2"
                            filter="url(#glow)"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
                        />
                    </svg>
                </div>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                    className="text-xl sm:text-2xl md:text-3xl text-muted-foreground font-light mb-4"
                >
                    Clinical Data Scientist
                </motion.p>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
                >
                    Transforming Biomedical Signals into Actionable Intelligence
                    <span className="block mt-2 text-sm">
                        ECG Signals • Biosensors • Real-World Clinical Data • Machine Learning
                    </span>
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <a
                        href="#projects"
                        className="btn-primary"
                    >
                        <Database className="w-5 h-5" />
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-4 border border-border rounded-lg text-foreground font-medium
                       transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 flex items-center gap-2"
                    >
                        <Brain className="w-5 h-5" />
                        Get in Touch
                    </a>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6, duration: 0.5 }}
                    className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto"
                >
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mono">7+</div>
                        <div className="text-xs sm:text-sm text-muted-foreground mt-1">Years Experience</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-success mono">100K+</div>
                        <div className="text-xs sm:text-sm text-muted-foreground mt-1">Records Processed</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-secondary mono">MSc</div>
                        <div className="text-xs sm:text-sm text-muted-foreground mt-1">Data Science</div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Hint */}
            <motion.button
                onClick={scrollToAbout}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
                   text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
                <span className="text-xs mono tracking-wider">[ SYSTEM INITIALIZING... ]</span>
                <ChevronDown className="w-5 h-5" />
            </motion.button>

            {/* Corner Decorations */}
            <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
            <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/30" />
            <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-primary/30" />
            <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30" />
        </section>
    );
};

export default Hero;
