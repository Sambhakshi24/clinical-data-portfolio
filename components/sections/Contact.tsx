"use client"

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Send, Linkedin, Mail, Phone, MapPin,
    Github, FileText, ArrowUpRight, CheckCircle
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const Contact = () => {
    // Dialog state is managed here
    const [showDialog, setShowDialog] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowDialog(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'Sameer.Bhakshi24@gmail.com',
            href: 'mailto:Sameer.Bhakshi24@gmail.com',
            color: '#00F0FF'
        },
        {
            icon: Phone,
            label: 'Phone',
            value: '+44 7344 262334',
            href: 'tel:+447344262334',
            color: '#7000FF'
        },
        {
            icon: MapPin,
            label: 'Location',
            value: 'London, United Kingdom',
            href: '#',
            color: '#00FF9D'
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            value: 'linkedin.com/in/sameer-bhakshi24',
            href: 'https://linkedin.com/in/sameer-bhakshi24',
            color: '#00F0FF'
        },
    ];

    return (
        <section
            id="contact"
            className="relative py-24 md:py-32 px-4 bg-background"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary text-sm mono tracking-wider">ESTABLISH UPLINK</span>
                    <h2 className="section-title mt-2">
                        Let's <span className="gradient-text">Connect</span>
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Ready to deploy data solutions for your next clinical challenge?
                        I'm available for opportunities in healthcare AI and clinical data science.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Left Column - Contact Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="glass-panel p-6"
                        >
                            <h3 className="text-lg font-bold text-foreground mb-6">Contact Information</h3>

                            <div className="space-y-4">
                                {contactInfo.map((info) => (
                                    <a
                                        key={info.label}
                                        href={info.href}
                                        target={info.href.startsWith('http') ? '_blank' : undefined}
                                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="flex items-center gap-4 p-4 bg-card rounded-lg
                             hover:border-primary/30 border border-transparent transition-all group"
                                    >
                                        <div
                                            className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                                            style={{ backgroundColor: `${info.color}15` }}
                                        >
                                            <info.icon className="w-5 h-5" style={{ color: info.color }} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs text-muted-foreground">{info.label}</p>
                                            <p className="text-sm text-foreground truncate group-hover:text-primary transition-colors">
                                                {info.value}
                                            </p>
                                        </div>
                                        <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Availability Status */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="glass-panel p-6"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="relative">
                                    <div className="w-3 h-3 rounded-full bg-success" />
                                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-success animate-ping" />
                                </div>
                                <span className="text-success font-medium">Available for Opportunities</span>
                            </div>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <p>• Based in the UK</p>
                                <p>• Full right to work</p>
                                <p>• Available immediately</p>
                            </div>
                        </motion.div>

                        {/* Quick Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex gap-3"
                        >
                            <a
                                href="https://linkedin.com/in/sameer-bhakshi24"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 p-3 glass-panel rounded-lg text-center hover:border-primary/30 transition-all group"
                            >
                                <Linkedin className="w-5 h-5 mx-auto mb-2 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-xs text-muted-foreground">LinkedIn</span>
                            </a>
                            <a
                                href="#"
                                className="flex-1 p-3 glass-panel rounded-lg text-center hover:border-primary/30 transition-all group"
                            >
                                <Github className="w-5 h-5 mx-auto mb-2 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-xs text-muted-foreground">GitHub</span>
                            </a>
                            <a
                                href="#"
                                className="flex-1 p-3 glass-panel rounded-lg text-center hover:border-primary/30 transition-all group"
                            >
                                <FileText className="w-5 h-5 mx-auto mb-2 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-xs text-muted-foreground">CV</span>
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Column - Contact Form */}
                    <div className="lg:col-span-3">
                        <motion.form
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            onSubmit={handleSubmit}
                            className="glass-panel p-8"
                        >
                            <h3 className="text-lg font-bold text-foreground mb-6">Send Message</h3>

                            <div className="space-y-6">
                                {/* Name & Email Row */}
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm text-muted-foreground mb-2">
                                            Name: <span className="text-primary">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="input-terminal"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-muted-foreground mb-2">
                                            Email: <span className="text-primary">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="input-terminal"
                                            placeholder="Enter your email"
                                        />
                                    </div>
                                </div>

                                {/* Subject */}
                                <div>
                                    <label className="block text-sm text-muted-foreground mb-2">
                                        Subject: <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="input-terminal"
                                        placeholder="What is this regarding?"
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="block text-sm text-muted-foreground mb-2">
                                        Message: <span className="text-primary">*</span>
                                    </label>
                                    <textarea
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="input-terminal resize-none"
                                        placeholder="Tell me about your project or opportunity..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full py-4 bg-primary/10 border border-primary/50 rounded-lg
                           text-primary font-medium flex items-center justify-center gap-2
                           hover:bg-primary/20 hover:border-primary transition-all duration-300
                           group"
                                >
                                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    INITIATE CONTACT
                                </button>
                            </div>
                        </motion.form>
                    </div>
                </div>
            </div>

            {/* Success Dialog */}
            <Dialog open={showDialog} onOpenChange={setShowDialog}>
                <DialogContent className="bg-card border-border text-foreground">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-success">
                            <CheckCircle className="w-6 h-6" />
                            Message Sent Successfully
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground">
                            Thank you for reaching out! I'll get back to you within 24-48 hours.
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </section>
    );
};

export default Contact;
