"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Users, ArrowRight, Lock, LayoutDashboard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminPortal() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple client-side check for now (as requested for local workflow)
        // In a real production app, this should be server-side or via NextAuth
        // Assuming password is 'admin123' for demo purposes or env var
        const validPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';

        if (password === validPassword) {
            router.push('/keystatic');
        } else {
            setError('Access Denied: Invalid Credentials');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <main className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-20 pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-20 pointer-events-none" />

            <div className="max-w-md w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="bg-card/50 backdrop-blur-md border border-secondary/20 rounded-2xl p-8 md:p-12 shadow-2xl"
                >
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                            <LayoutDashboard className="w-8 h-8 text-secondary" />
                        </div>
                        <h2 className="text-2xl font-bold">Admin Verification</h2>
                        <p className="text-sm text-muted-foreground mt-2">Enter credentials to access CMS</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <input
                                type="password"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-center focus:outline-none focus:border-secondary transition-colors"
                                autoFocus
                            />
                        </div>

                        {error && (
                            <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-destructive text-sm text-center"
                            >
                                {error}
                            </motion.p>
                        )}

                        <div className="mt-6">
                            <button
                                type="submit"
                                className="w-full px-4 py-3 rounded-lg bg-secondary text-white font-medium hover:bg-secondary/90 transition-colors shadow-lg shadow-secondary/25"
                            >
                                Access Dashboard
                            </button>
                        </div>

                        <div className="mt-6 text-center">
                            <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                                ← Return to Portfolio
                            </Link>
                        </div>
                    </form>
                </motion.div>
            </div>
        </main>
    );
}
