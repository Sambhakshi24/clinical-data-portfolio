"use client"

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Code2, Database, BarChart3, Activity, GitBranch,
    Microscope, HeartPulse, Brain, Eye, FileSearch,
    Layers, Zap, Shield, TrendingUp, Server
} from 'lucide-react';

interface SkillCategory {
    category: string;
    skills: readonly string[];
    color: string;
    icon: string;
}

interface SkillsProps {
    skillsData?: SkillCategory[];
}

const Skills = ({ skillsData = [] }: SkillsProps) => {
    const [activeNode, setActiveNode] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch for dynamic visuals
    useEffect(() => {
        setMounted(true);
    }, []);

    const iconMap: Record<string, any> = {
        'brain': Brain,
        'database': Database,
        'activity': Activity,
        'code': Code2,
    };

    const skillCategories = skillsData.map(cat => ({
        name: cat.category,
        color: cat.color,
        skills: cat.skills.map(s => ({
            id: s.toLowerCase().replace(/\s+/g, ''),
            label: s,
            icon: iconMap[cat.icon] || Zap,
            desc: '' // Description removed from schema for simplicity or can be added back
        }))
    }));

    // Fallback if no data
    if (skillCategories.length === 0) return null;

    return (
        <section
            id="skills"
            className="relative py-24 md:py-32 px-4 overflow-hidden bg-background"
        >
            {/* Background Effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />

            {/* Network Grid Background */}
            <div className="absolute inset-0 opacity-[0.03]">
                <svg className="w-full h-full">
                    <defs>
                        <pattern id="hexGrid" width="50" height="43.4" patternUnits="userSpaceOnUse">
                            <path
                                d="M25 0 L50 14.4 L50 38.6 L25 53 L0 38.6 L0 14.4 Z"
                                fill="none"
                                stroke="#00F0FF"
                                strokeWidth="0.5"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#hexGrid)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary text-sm mono tracking-wider">CORE MODULES</span>
                    <h2 className="section-title mt-2">
                        Technical <span className="gradient-text">Capabilities</span>
                    </h2>
                    <p className="section-subtitle mx-auto">
                        A comprehensive stack built for clinical data science—combining programming expertise
                        with domain-specific knowledge in biomedical signal processing.
                    </p>
                </motion.div>

                {/* Skills Network */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1, duration: 0.6 }}
                            className="glass-panel p-6 relative overflow-hidden group"
                        >
                            {/* Category Header */}
                            <div className="flex items-center gap-3 mb-6">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                                    style={{
                                        backgroundColor: `${category.color}15`,
                                        boxShadow: `0 0 20px ${category.color}20`
                                    }}
                                >
                                    <Zap className="w-5 h-5" style={{ color: category.color }} />
                                </div>
                                <h3 className="text-lg font-bold text-foreground">{category.name}</h3>
                            </div>

                            {/* Skills List */}
                            <div className="space-y-3">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skill.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (catIndex * 0.1) + (skillIndex * 0.05), duration: 0.4 }}
                                        className="group/skill p-3 rounded-lg bg-card border border-border
                               hover:border-primary/50 transition-all duration-300 cursor-pointer"
                                        onMouseEnter={() => setActiveNode(skill.id)}
                                        onMouseLeave={() => setActiveNode(null)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <skill.icon
                                                className="w-4 h-4 transition-colors duration-300"
                                                style={{
                                                    color: activeNode === skill.id ? '#00F0FF' : category.color
                                                }}
                                            />
                                            <div>
                                                <p className="text-sm font-medium text-foreground group-hover/skill:text-primary transition-colors">
                                                    {skill.label}
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{skill.desc}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Glow Effect */}
                            <div
                                className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                                style={{ backgroundColor: category.color }}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Central Hub Visualization */}
                <div className="mt-16 flex justify-center">
                    <div className="relative">
                        {/* Central Node */}
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 
                            border border-primary/30 flex items-center justify-center relative z-10
                            glow-cyan">
                            <div className="text-center">
                                <Brain className="w-8 h-8 text-primary mx-auto mb-1" />
                                <p className="text-xs text-foreground font-medium">Clinical AI</p>
                                <p className="text-[10px] text-muted-foreground mono">CORE SYSTEM</p>
                            </div>
                        </div>

                        {/* Orbiting Connections - Client Only */}
                        {mounted && (
                            <>
                                <div className="absolute inset-0 -m-8">
                                    {[0, 72, 144, 216, 288].map((deg, i) => (
                                        <motion.div
                                            key={deg}
                                            className="absolute w-4 h-4 rounded-full"
                                            style={{
                                                backgroundColor: i % 2 === 0 ? '#00F0FF' : '#7000FF',
                                                boxShadow: `0 0 10px ${i % 2 === 0 ? '#00F0FF' : '#7000FF'}`,
                                                left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 80}px - 8px)`,
                                                top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 80}px - 8px)`,
                                            }}
                                            animate={{
                                                scale: [1, 1.2, 1],
                                                opacity: [1, 0.7, 1]
                                            }}
                                            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                                        />
                                    ))}
                                </div>

                                {/* Connection Lines */}
                                <svg className="absolute inset-0 -m-16 w-[calc(100%+8rem)] h-[calc(100%+8rem)] pointer-events-none">
                                    {[0, 72, 144, 216, 288].map((deg) => (
                                        <line
                                            key={deg}
                                            x1="50%"
                                            y1="50%"
                                            x2={`${50 + Math.cos((deg * Math.PI) / 180) * 40}%`}
                                            y2={`${50 + Math.sin((deg * Math.PI) / 180) * 40}%`}
                                            stroke="url(#lineGradient)"
                                            strokeWidth="1"
                                            strokeDasharray="4 4"
                                            opacity="0.3"
                                        />
                                    ))}
                                    <defs>
                                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.5" />
                                            <stop offset="100%" stopColor="#7000FF" stopOpacity="0.5" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </>
                        )}
                    </div>
                </div>

                {/* Bottom Stats */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Programming Languages', value: '3+', color: '#00F0FF' },
                        { label: 'Clinical Domains', value: '5+', color: '#7000FF' },
                        { label: 'Analysis Tools', value: '10+', color: '#00FF9D' },
                        { label: 'Years of Experience', value: '7+', color: '#00F0FF' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center p-4 glass-panel rounded-lg">
                            <p className="text-2xl md:text-3xl font-bold mono" style={{ color: stat.color }}>
                                {stat.value}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
