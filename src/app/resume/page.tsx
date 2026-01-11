import React from "react";
import KeyMetrics from "@/components/resume/KeyMetrics";
import CertificationGrid from "@/components/resume/CertificationGrid";
import Timeline from "@/components/resume/Timeline";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Resume | Amit Agrahari",
    description: "The digital dossier of my professional journey and technical expertise.",
};

export default function ResumePage() {
    return (
        <main className="min-h-screen bg-background relative px-6 pt-32 pb-20 md:px-20">

            {/* Background Ambience */}
            <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl mix-blend-overlay" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-neutral-900/50 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 mb-20 max-w-4xl">
                <h1 className="mb-6 text-6xl md:text-8xl font-serif text-foreground tracking-tight">
                    Engineering <br /> <span className="text-neutral-500">Intelligence.</span>
                </h1>
                <p className="text-xl md:text-2xl text-neutral-400 leading-relaxed max-w-2xl">
                    Oracle Certified AI Professional & Open Source Maintainer. <br />
                    Architecting scalable LLM systems and cloud infrastructure.
                </p>
            </div>

            <div className="relative z-10">
                <KeyMetrics />
                <Timeline />
                <div className="mt-24">
                    <CertificationGrid />
                </div>
            </div>
        </main>
    );
}
