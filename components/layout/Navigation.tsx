"use client"

import { useState, useEffect } from 'react';
import { HeartPulse, Menu, X } from 'lucide-react';
import Link from 'next/link';

const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);

            // Update active section based on scroll position
            const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 200) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'experience', label: 'Experience' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
    ];

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? 'bg-background/90 backdrop-blur-xl border-b border-border/50'
                        : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link
                            href="/#hero"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('hero');
                            }}
                            className="flex items-center gap-2 group"
                        >
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center
                            group-hover:bg-primary/20 transition-colors">
                                <HeartPulse className="w-4 h-4 text-primary" />
                            </div>
                            <span className="text-foreground font-medium hidden sm:block">Sameer Bhakshi</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className={`px-4 py-2 text-sm rounded-lg transition-all duration-300 ${activeSection === item.id
                                            ? 'text-primary bg-primary/10'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <div className="hidden md:block">
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="px-4 py-2 bg-primary/10 border border-primary/50 rounded-lg
                         text-primary text-sm font-medium hover:bg-primary/20 transition-all"
                            >
                                Get in Touch
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden w-10 h-10 flex items-center justify-center text-foreground"
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" />
                <div className="relative h-full flex flex-col items-center justify-center gap-6">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`text-2xl font-medium transition-colors ${activeSection === item.id ? 'text-primary' : 'text-foreground'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="mt-4 px-8 py-3 bg-primary/10 border border-primary/50 rounded-lg
                     text-primary font-medium"
                    >
                        Get in Touch
                    </button>
                </div>
            </div>
        </>
    );
};

export default Navigation;
