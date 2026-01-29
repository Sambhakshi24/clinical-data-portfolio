"use client"

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    HeartPulse, Shield, Microscope, Activity,
    ArrowRight, ExternalLink, Github, TrendingUp, TrendingDown
} from 'lucide-react';

interface Project {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    image: string; // URL path
    metrics: { value: string; label: string; color: string }[];
    technologies: string[];
    icon: string; // 'heart' | 'shield' | ...
    color: string; // inferred or passed
    projectDocument?: string | null;
}

interface ProjectsProps {
    projects?: Project[];
}

const iconMap: Record<string, React.ElementType> = {
    'heart': HeartPulse,
    'shield': Shield,
    'microscope': Microscope,
    'activity': Activity,
};

const Projects = ({ projects = [] }: ProjectsProps) => {
    const [activeProject, setActiveProject] = useState(0);

    // Fallback if no projects are passed (e.g. during initial setup)
    // Fallback if no projects are passed
    const hasProjects = projects && projects.length > 0;

    if (!hasProjects) {
        return (
            <section id="projects" className="py-24 px-4 bg-background flex flex-col items-center justify-center min-h-[50vh]">
                <div className="max-w-7xl mx-auto text-center">
                    <span className="text-primary text-sm mono tracking-wider">CASE STUDIES</span>
                    <h2 className="section-title mt-2 mb-6">Featured <span className="gradient-text">Projects</span></h2>
                    <div className="p-8 border border-border border-dashed rounded-xl bg-card/50 max-w-md mx-auto">
                        <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Projects are currently being updated.</p>
                        <p className="text-xs text-muted-foreground mt-2">Please check back soon.</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            id="projects"
            className="relative py-24 md:py-32 px-4 bg-background"
        >
            {/* Background Effects */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary text-sm mono tracking-wider">CASE STUDIES</span>
                    <h2 className="section-title mt-2">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Real-world implementations delivering measurable impact in clinical data science—
                        from signal processing to predictive analytics.
                    </p>
                </motion.div>

                {/* Desktop View: Grid */}
                <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={`desktop-${project.id}`}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.8 }}
                            className="group"
                            onMouseEnter={() => setActiveProject(index)}
                        >
                            <div className="relative h-[450px] overflow-hidden rounded-xl
                              border border-border hover:border-primary/50 transition-all duration-500 bg-card">
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-50"
                                    style={{ backgroundColor: '#1a1a24' }} /* Replace with project.image */
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />

                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full w-fit mb-4"
                                        style={{ backgroundColor: `${project.color}20` }}>
                                        {(() => {
                                            const Icon = iconMap[project.icon as keyof typeof iconMap] || Activity;
                                            return <Icon className="w-4 h-4" style={{ color: project.color }} />;
                                        })()}
                                        <span className="text-xs font-medium" style={{ color: project.color }}>{project.subtitle}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-sm text-foreground/70 mb-4 line-clamp-3">{project.description}</p>

                                    <div className="grid grid-cols-3 gap-2 mb-4">
                                        {project.metrics.map((metric) => (
                                            <div key={metric.label} className="text-center p-2 bg-card/80 rounded-lg">
                                                <span className="text-lg font-bold mono" style={{ color: metric.color || '#00FF9D' }}>{metric.value}</span>
                                                <p className="text-[10px] text-muted-foreground">{metric.label}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/50
                                     rounded-lg text-primary text-sm font-medium hover:bg-primary/20 transition-all">
                                            View Details
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                        {project.projectDocument && (
                                            <a
                                                href={project.projectDocument}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 border border-border rounded-lg text-muted-foreground
                                     hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center"
                                                title="Download Case Study"
                                            >
                                                <Shield className="w-4 h-4" /> {/* Using Shield as generic doc icon or import FileText */}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile View: Horizontal Snap Carousel */}
                <div className="md:hidden flex overflow-x-auto pb-8 -mx-4 px-4 snap-x space-x-4 scrollbar-hide">
                    {projects.map((project) => (
                        <div key={`mobile-${project.id}`} className="min-w-[85vw] snap-center">
                            <div className="relative h-[500px] overflow-hidden rounded-xl border border-border bg-card flex flex-col">
                                {/* Mobile Image Area (Top) */}
                                <div className="h-48 relative bg-muted/20 shrink-0">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Activity className="w-12 h-12 text-muted-foreground/20" />
                                    </div>
                                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur px-3 py-1 rounded-full border border-border">
                                        {(() => {
                                            const Icon = iconMap[project.icon as keyof typeof iconMap] || Activity;
                                            return <Icon className="w-4 h-4" style={{ color: project.color }} />;
                                        })()}
                                    </div>
                                </div>

                                <div className="p-5 flex flex-col flex-1">
                                    <span className="text-xs font-medium mb-2" style={{ color: project.color }}>{project.subtitle}</span>
                                    <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
                                    <p className="text-sm text-foreground/70 mb-4 line-clamp-4 flex-1">{project.description}</p>

                                    <div className="grid grid-cols-3 gap-2 mb-4">
                                        {project.metrics.slice(0, 3).map((metric) => (
                                            <div key={metric.label} className="text-center p-2 bg-muted/10 rounded-lg border border-border/50">
                                                <span className="text-base font-bold mono block" style={{ color: metric.color }}>{metric.value}</span>
                                                <span className="text-[9px] text-muted-foreground uppercase tracking-wider">{metric.label}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex gap-3 mt-auto">
                                        <button className="flex-1 py-3 bg-primary/10 border border-primary/50 rounded-lg text-primary text-sm font-bold flex items-center justify-center gap-2">
                                            View Case Study <ArrowRight className="w-4 h-4" />
                                        </button>
                                        {project.projectDocument && (
                                            <a
                                                href={project.projectDocument}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-12 flex items-center justify-center border border-border rounded-lg text-muted-foreground hover:border-primary/50 hover:text-primary transition-all"
                                                title="Download Case Study"
                                            >
                                                <Shield className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <p className="text-muted-foreground mb-4">
                        Interested in seeing more of my work?
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-primary/50 rounded-lg
                     text-primary hover:bg-primary/10 transition-all font-medium"
                    >
                        <ExternalLink className="w-4 h-4" />
                        Let's Discuss Your Project
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
