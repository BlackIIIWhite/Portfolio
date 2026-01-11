"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const projects = [
    {
        title: "Dapropy",
        category: "Python Library",
        description: "Data Preprocessing simplified. A comprehensive library for cleaning and preparing datasets for ML pipelines.",
        year: "2025"
    },
    {
        title: "AWS Deployer Agent",
        category: "Cloud Infrastructure",
        description: "Automated agent that provisions and manages AWS resources using natural language commands.",
        year: "2024"
    },
    {
        title: "Fine-Tune Experiments",
        category: "LLM Research",
        description: "A collection of fine-tuned models optimized for specific coding tasks and logic reasoning.",
        year: "2024"
    },
    {
        title: "Quiz Project",
        category: "Interactive Tool",
        description: "Real-time assessment platform with adaptive difficulty and analytics dashboard.",
        year: "2023"
    }
];

export default function Projects() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Keep the container sticky for 300vh, move the content horizontally
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-background">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-10 pl-20 pr-20">

                    <div className="flex h-[70vh] w-[40vw] min-w-[300px] flex-col justify-center">
                        <h2 className="text-4xl md:text-6xl font-serif">Selected <br /> Works</h2>
                        <p className="mt-4 text-neutral-500 max-w-xs">
                            A showcase of technical depth and creative engineering.
                            <br />Scroll to explore.
                        </p>
                    </div>

                    {projects.map((project, i) => (
                        <div
                            key={i}
                            className="group relative h-[70vh] w-[60vw] md:w-[50vw] min-w-[300px] flex-shrink-0 overflow-hidden rounded-md border border-neutral-800 bg-neutral-900 transition-colors duration-500 hover:border-neutral-600"
                        >
                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 z-20 bg-gradient-to-t from-black/80 to-transparent">
                                <span className="font-mono text-xs text-neutral-400 mb-2">{project.category} — {project.year}</span>
                                <h3 className="text-3xl md:text-4xl font-sans font-bold text-foreground mb-4">{project.title}</h3>
                                <p className="text-neutral-300 max-w-md">{project.description}</p>
                            </div>

                            {/* Background Image */}
                            <div className="absolute inset-0 z-10 bg-neutral-800 transition-transform duration-700 group-hover:scale-105 opacity-40">
                                <Image
                                    src={i % 2 === 0 ? "/images/abstract_code_flow.png" : "/images/cloud_infrastructure.png"}
                                    alt="Project Visual"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    ))}

                </motion.div>
            </div>
        </section>
    );
}
