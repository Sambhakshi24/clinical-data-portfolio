"use client"

import { HeartPulse, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
    // In strict Next.js environment without window bound check
    const scrollToTop = () => {
        if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative py-12 px-4 border-t border-border">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Logo & Copyright */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <HeartPulse className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-foreground font-medium">Sameer Bhakshi</p>
                            <p className="text-xs text-muted-foreground">
                                © {currentYear} Clinical Data Scientist
                            </p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-wrap justify-center gap-6">
                        {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                        <a
                            href="https://linkedin.com/in/sameer-bhakshi24"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-lg bg-card border border-border 
                       flex items-center justify-center text-muted-foreground
                       hover:border-primary/50 hover:text-primary transition-all"
                        >
                            <Linkedin className="w-4 h-4" />
                        </a>
                        <a
                            href="mailto:Sameer.Bhakshi24@gmail.com"
                            className="w-10 h-10 rounded-lg bg-card border border-border 
                       flex items-center justify-center text-muted-foreground
                       hover:border-primary/50 hover:text-primary transition-all"
                        >
                            <Mail className="w-4 h-4" />
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 rounded-lg bg-card border border-border 
                       flex items-center justify-center text-muted-foreground
                       hover:border-primary/50 hover:text-primary transition-all"
                        >
                            <Github className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Back to Top */}
                    <button
                        onClick={scrollToTop}
                        className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/50 
                     flex items-center justify-center text-primary
                     hover:bg-primary/20 transition-all"
                        aria-label="Back to top"
                    >
                        <ArrowUp className="w-4 h-4" />
                    </button>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-6 border-t border-border/50 text-center">
                    <p className="text-xs text-muted-foreground">
                        Built with Next.js, TypeScript, Tailwind CSS & Framer Motion
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 mono">
                        [ CLINICAL_INTELLIGENCE_SYSTEM_v2.1 ] • <Link href="/admin-login" className="hover:text-primary transition-colors">Admin Portal</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
