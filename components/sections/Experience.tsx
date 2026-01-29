"use client"

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Briefcase, TrendingDown, TrendingUp,
    Shield, Zap, Database, Users, Award
} from 'lucide-react';

interface ExperienceItem {
    role: string;
    company: string;
    period: string;
    description: string;
    highlights: readonly string[];
    metrics: readonly { value: string; label: string; trend: string }[];
}

interface ExperienceProps {
    experienceData?: ExperienceItem[];
}

const Experience = ({ experienceData = [] }: ExperienceProps) => {
    // We can use useScroll relative to the container for the spine fill
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    // Use passed data or fallback to empty array (or original hardcoded if we want a default state)
    // Note: Keystatic data doesn't have icon/color/location fields in schema yet based on my previous edit?
    // Wait, I didn't add icon/color/location to schema. I should add them or map them.
    // Let's assume for now we perform a mapping or just use defaults.

    // Mapping function to enrich CMS data with UI props (icons)
    const mapIcon = (role: string) => {
        if (role.includes('Trainer')) return Zap;
        if (role.includes('Lead') || role.includes('Management')) return Users;
        return Database;
    };

    const experiences = experienceData.length > 0 ? experienceData.map((exp, i) => ({
        ...exp,
        location: 'London, UK', // Default or add to schema
        icon: mapIcon(exp.role),
        color: i % 3 === 0 ? '#00F0FF' : i % 3 === 1 ? '#7000FF' : '#00FF9D',
        metrics: exp.metrics.map(m => ({ ...m, trend: m.trend.includes('down') ? 'down' : 'up' as 'up' | 'down' }))
    })) : [];

    if (experiences.length === 0) {
        return (
            <section id="experience" className="relative py-24 px-4 bg-background border-t border-primary/10">
                {/* Attach ref to satisfy useScroll */}
                <div ref={containerRef} className="max-w-6xl mx-auto text-center">
                    <h2 className="section-title mb-4">Professional <span className="gradient-text">Experience</span></h2>
                    <p className="text-muted-foreground">Detailed experience entries coming soon.</p>
                </div>
            </section>
        );
    }
    return (
        <section
            id="experience"
            className="relative py-24 md:py-32 px-4 bg-background"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-30 pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary text-sm mono tracking-wider">SYSTEM LOG</span>
                    <h2 className="section-title mt-2">
                        Professional <span className="gradient-text">Experience</span>
                    </h2>
                    <p className="section-subtitle mx-auto">
                        A track record of delivering measurable impact in clinical data science—
                        from automated pipelines to AI validation frameworks.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div ref={containerRef} className="relative">
                    {/* Timeline Spine */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2">
                        <motion.div
                            style={{ scaleY }}
                            className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-success origin-top w-full h-full"
                        />
                    </div>

                    {/* Experience Items */}
                    <div className="space-y-12 md:space-y-16">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.role}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                className={`relative flex flex-col md:flex-row gap-6 md:gap-12
                           ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                            >
                                {/* Timeline Node */}
                                <div className="absolute left-4 md:left-1/2 top-0 w-8 h-8 -translate-x-1/2 
                                rounded-full bg-card border-2 flex items-center justify-center z-10"
                                    style={{ borderColor: exp.color }}>
                                    <exp.icon className="w-4 h-4" style={{ color: exp.color }} />
                                </div>

                                {/* Content Card */}
                                <div className={`ml-12 md:ml-0 md:w-[calc(50%-3rem)] 
                                ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                    <div className="glass-panel p-6 hover:border-primary/30 transition-all duration-300">
                                        {/* Header */}
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                                                <p className="text-primary font-medium">{exp.company}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-muted-foreground mono">{exp.period}</p>
                                                <p className="text-xs text-muted-foreground">{exp.location}</p>
                                            </div>
                                        </div>

                                        {/* Metrics */}
                                        <div className="grid grid-cols-3 gap-3 mb-6">
                                            {exp.metrics.map((metric) => (
                                                <div
                                                    key={metric.label}
                                                    className="text-center p-3 bg-card rounded-lg"
                                                >
                                                    <div className="flex items-center justify-center gap-1 mb-1">
                                                        <span
                                                            className="text-lg md:text-xl font-bold mono"
                                                            style={{ color: metric.trend === 'up' ? '#00FF9D' : '#FF0055' }}
                                                        >
                                                            {metric.value}
                                                        </span>
                                                        {metric.trend === 'up' ? (
                                                            <TrendingUp className="w-4 h-4 text-success" />
                                                        ) : (
                                                            <TrendingDown className="w-4 h-4 text-destructive" />
                                                        )}
                                                    </div>
                                                    <p className="text-[10px] text-muted-foreground leading-tight">{metric.label}</p>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Highlights */}
                                        <ul className="space-y-2">
                                            {exp.highlights.map((highlight, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                                                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                                        style={{ backgroundColor: exp.color }} />
                                                    {highlight}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Empty space for alternating layout */}
                                <div className="hidden md:block md:w-[calc(50%-3rem)]" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { icon: Briefcase, label: 'Total Experience', value: '7+ Years', color: '#00F0FF' },
                        { icon: Shield, label: 'Clinical Trials', value: 'Phase I–IV', color: '#7000FF' },
                        { icon: Database, label: 'Records Managed', value: '200K+', color: '#00FF9D' },
                        { icon: Award, label: 'Certifications', value: '6+', color: '#00F0FF' },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="glass-panel p-4 text-center group hover:border-primary/30 transition-all"
                        >
                            <stat.icon className="w-6 h-6 mx-auto mb-2 transition-colors" style={{ color: stat.color }} />
                            <p className="text-xl font-bold text-foreground mono">{stat.value}</p>
                            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
