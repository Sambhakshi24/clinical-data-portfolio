"use client"

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, HeartPulse, Microscope, Code2, Database, LineChart } from 'lucide-react';

const About = () => {
    // Parallax logic placeholder if needed, usually simple motion values work
    const skills = [
        { icon: Code2, label: 'Python', color: '#00F0FF' },
        { icon: Database, label: 'SQL', color: '#7000FF' },
        { icon: LineChart, label: 'R', color: '#00FF9D' },
        { icon: HeartPulse, label: 'Signal Processing', color: '#00F0FF' },
        { icon: Microscope, label: 'Biomarkers', color: '#7000FF' },
        { icon: GraduationCap, label: 'Clinical Trials', color: '#00FF9D' },
    ];

    return (
        <section
            id="about"
            className="relative py-24 md:py-32 px-4 bg-background"
        >
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
            `,
                        backgroundSize: '50px 50px'
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
                    {/* Left Column - Identity Card */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="glass-panel p-8 relative overflow-hidden"
                        >
                            {/* Glow effect */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-[60px]" />

                            {/* Header */}
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <HeartPulse className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground">Identity Protocol</h3>
                                        <p className="text-sm text-muted-foreground mono">v2.0.25 | ACTIVE</p>
                                    </div>
                                </div>

                                {/* Quote */}
                                <blockquote className="text-lg text-foreground/90 italic mb-6 border-l-2 border-primary pl-4">
                                    "From nursing fundamentals to neural networks."
                                </blockquote>

                                {/* Credentials */}
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
                                        <GraduationCap className="w-5 h-5 text-primary" />
                                        <div>
                                            <p className="text-sm font-medium text-foreground">M.Sc. Data Science</p>
                                            <p className="text-xs text-muted-foreground">University of Wolverhampton</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
                                        <Microscope className="w-5 h-5 text-secondary" />
                                        <div>
                                            <p className="text-sm font-medium text-foreground">M.Sc. Biomedical Science</p>
                                            <p className="text-xs text-muted-foreground">University of East London</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
                                        <HeartPulse className="w-5 h-5 text-success" />
                                        <div>
                                            <p className="text-sm font-medium text-foreground">B.Sc. Nursing</p>
                                            <p className="text-xs text-muted-foreground">Kempe Gowda Institute</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Skill Tags */}
                        <div className="mt-6 flex flex-wrap gap-3">
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={skill.label}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
                                    className="flex items-center gap-2 px-4 py-2 glass-panel rounded-full
                             hover:border-primary/50 transition-all duration-300 cursor-default"
                                >
                                    <skill.icon className="w-4 h-4" style={{ color: skill.color }} />
                                    <span className="text-sm text-foreground">{skill.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Bio Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-3"
                    >
                        <div className="mb-8">
                            <span className="text-primary text-sm mono tracking-wider">ABOUT ME</span>
                            <h2 className="section-title mt-2">
                                Bridging <span className="gradient-text">Clinical Care</span> &{' '}
                                <span className="gradient-text">Computational Intelligence</span>
                            </h2>
                        </div>

                        <div className="space-y-6 text-foreground/80 leading-relaxed">
                            <p className="text-lg">
                                With an <span className="text-primary font-medium">MSc in Data Science</span> and a foundation
                                in <span className="text-success font-medium">Biomedical Science & Nursing</span>, I operate
                                at the intersection of clinical research and computational intelligence. My expertise lies in
                                decoding complex physiological time-series data—ECG signals, lab trends, and biomarkers—to drive
                                precision in healthcare outcomes.
                            </p>

                            <p>
                                Over <span className="text-primary font-medium mono">7+ years</span>, I've processed and analyzed
                                <span className="text-success font-medium mono"> 100,000+</span> clinical records across Phase I–IV trials,
                                building automated QC pipelines that reduced validation cycles by <span className="text-success font-medium">60%</span>.
                                My work spans from root-cause analysis of device-adjacent data streams to developing predictive models
                                for cancer treatment planning.
                            </p>

                            <p>
                                I'm passionate about transforming noisy real-world biomedical data into clean, actionable insights
                                that enable scientific decision-making. Whether it's signal processing ECG artifacts, engineering
                                ETL pipelines for biomarker trajectories, or creating interactive dashboards for clinical stakeholders—
                                I bring both the <span className="text-secondary font-medium">technical rigor</span> and{' '}
                                <span className="text-primary font-medium">clinical context</span> needed to drive impact.
                            </p>
                        </div>

                        {/* Key Focus Areas */}
                        <div className="mt-10 grid sm:grid-cols-2 gap-4">
                            <div className="metric-card">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <HeartPulse className="w-5 h-5 text-primary" />
                                    </div>
                                    <h4 className="font-semibold text-foreground">Signal Processing</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    ECG analysis, noise reduction, anomaly detection in physiological time-series
                                </p>
                            </div>

                            <div className="metric-card">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                                        <Database className="w-5 h-5 text-secondary" />
                                    </div>
                                    <h4 className="font-semibold text-foreground">Data Engineering</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Automated QC pipelines, ETL processes, reproducible research frameworks
                                </p>
                            </div>

                            <div className="metric-card">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                                        <LineChart className="w-5 h-5 text-success" />
                                    </div>
                                    <h4 className="font-semibold text-foreground">Statistical Modeling</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Hypothesis testing, regression, survival analysis, predictive modeling
                                </p>
                            </div>

                            <div className="metric-card">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Microscope className="w-5 h-5 text-primary" />
                                    </div>
                                    <h4 className="font-semibold text-foreground">Clinical Trials</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Phase I–IV experience, ePRO, digital health sensors, regulatory compliance
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
