"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Menu, Moon, Sun, Monitor, Activity } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navItems = [
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Dashboard", href: "/dashboard" },
]

export function Navbar() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const pathname = usePathname()
    const { setTheme } = useTheme()

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "fixed top-0 z-50 w-full border-b transition-all duration-300",
                isScrolled
                    ? "border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
                    : "border-transparent bg-transparent"
            )}
        >
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
                    <Activity className="h-6 w-6 text-primary" />
                    <span>Sameer.AI</span>
                </Link>
                <nav className="hidden md:flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === item.href ? "text-foreground" : "text-muted-foreground"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <ThemeToggle />
                </nav>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-6 w-6" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right">
                        <div className="flex flex-col gap-4 mt-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-lg font-medium"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="flex items-center gap-2">
                                <ThemeToggle />
                                <span>Theme</span>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    )
}

function ThemeToggle() {
    const { setTheme } = useTheme()

    return (
        <div className="flex items-center gap-1 border rounded-full p-1 bg-background/50 backdrop-blur-sm">
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full" onClick={() => setTheme("light")}>
                <Sun className="h-4 w-4" />
                <span className="sr-only">Light</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full" onClick={() => setTheme("dark")}>
                <Moon className="h-4 w-4" />
                <span className="sr-only">Dark</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full" onClick={() => setTheme("system")}>
                <Monitor className="h-4 w-4" />
                <span className="sr-only">System</span>
            </Button>
        </div>
    )
}
