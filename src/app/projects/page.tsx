import React from "react";
import ProjectGrid from "@/components/work/ProjectGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects | Amit Agrahari",
    description: "A showcase of engineering projects and AI experiments.",
};

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-background px-6 pt-32 pb-20 md:px-20">
            <div className="mb-20 max-w-2xl">
                <h1 className="mb-6 text-6xl md:text-8xl font-serif text-foreground">Projects</h1>
                <p className="text-xl text-neutral-400">
                    A comprehensive archive of open source contributions, AI experiments, and engineering solutions.
                </p>
            </div>

            <ProjectGrid />
        </main>
    );
}
