import { projects } from "@/lib/data"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

// This is required for static export if needed, and good practice
export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }))
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
    const project = projects.find((p) => p.slug === params.slug)

    if (!project) {
        notFound()
    }

    return (
        <div className="min-h-screen py-12 md:py-20">
            <div className="container px-4 md:px-6 max-w-4xl mx-auto">
                <Button variant="ghost" className="mb-8" asChild>
                    <Link href="/#projects">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
                    </Link>
                </Button>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex gap-2 mb-4">
                            <Badge>{project.category}</Badge>
                            {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">{project.title}</h1>
                        <p className="text-xl text-muted-foreground">{project.longDescription}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
                        <div className="p-6 bg-muted/30 rounded-lg border">
                            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Problem</div>
                            <p className="mt-2 text-base">{project.problem}</p>
                        </div>
                        <div className="p-6 bg-muted/30 rounded-lg border">
                            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Solution</div>
                            <p className="mt-2 text-base">{project.method}</p>
                        </div>
                        <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
                            <div className="text-sm font-semibold text-primary uppercase tracking-wider">Impact</div>
                            <p className="mt-2 text-base font-medium">{project.impact}</p>
                            <div className="mt-4 pt-4 border-t border-primary/20">
                                <div className="text-2xl font-bold">{project.stats.value}</div>
                                <div className="text-xs opacity-80">{project.stats.label}</div>
                            </div>
                        </div>
                    </div>

                    <div className="prose prose-gray dark:prose-invert max-w-none">
                        <h3>Technical Details</h3>
                        <p>
                            {project.method}
                        </p>
                        <h3>Data Sources</h3>
                        <p>
                            {project.data}
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}
