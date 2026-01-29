"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BarChart3, LineChart, PieChart } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
    return (
        <div className="min-h-screen py-12 md:py-20">
            <div className="container px-4 md:px-6">
                <div className="flex items-center justify-between mb-8">
                    <div className="space-y-1">
                        <Button variant="ghost" className="pl-0 mb-2" asChild>
                            <Link href="/">
                                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                            </Link>
                        </Button>
                        <h1 className="text-3xl font-bold tracking-tight">Interactive Dashboards</h1>
                        <p className="text-muted-foreground">
                            Live demos of clinical analytics dashboards.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Placeholder Dashboards */}
                    <Card className="opacity-70 cursor-not-allowed">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <LineChart className="h-5 w-5" /> Patient Vitals Monitor
                            </CardTitle>
                            <CardDescription>Real-time ICU vitals tracking (Coming Soon)</CardDescription>
                        </CardHeader>
                        <CardContent className="h-40 flex items-center justify-center bg-muted/20">
                            <span className="text-sm text-muted-foreground">Interactive Demo Loading...</span>
                        </CardContent>
                    </Card>

                    <Card className="opacity-70 cursor-not-allowed">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart3 className="h-5 w-5" /> Trial Recruitment Stats
                            </CardTitle>
                            <CardDescription>Global site performance metrics (Coming Soon)</CardDescription>
                        </CardHeader>
                        <CardContent className="h-40 flex items-center justify-center bg-muted/20">
                            <span className="text-sm text-muted-foreground">Interactive Demo Loading...</span>
                        </CardContent>
                    </Card>

                    <Card className="opacity-70 cursor-not-allowed">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <PieChart className="h-5 w-5" /> AE Distribution
                            </CardTitle>
                            <CardDescription>Adverse event breakdown by SOC (Coming Soon)</CardDescription>
                        </CardHeader>
                        <CardContent className="h-40 flex items-center justify-center bg-muted/20">
                            <span className="text-sm text-muted-foreground">Interactive Demo Loading...</span>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
