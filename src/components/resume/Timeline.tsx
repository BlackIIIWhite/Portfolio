"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

interface TimelineData {
    year: string;
    role: string;
    company: string;
    description: string;
    skills: string[];
}

const timelineData: TimelineData[] = [
    {
        year: "Jan 2025 — Present",
        role: "Creator & Lead Maintainer",
        company: "Dapropy (Open-Source)",
        description: "Engineered and published 'Dapropy' on PyPI, a custom data preprocessing library. Achieved 500+ estimated downloads, reducing code verbosity by 60%. modular architecture compatible with Pandas/NumPy.",
        skills: ["Python", "PyPI", "Pandas", "Open Source"]
    },
    {
        year: "Oct 2025 — Dec 2025",
        role: "AI DevOps Engineer",
        company: "CloudCraft Agent Project",
        description: "Built an autonomous DevOps agent using AWS Bedrock (Claude 3) to interpret natural language commands. Automated EC2/S3 provisioning, reducing deployment time from 20m to 30s with 99% success rate.",
        skills: ["AWS Bedrock", "Claude 3", "Boto3", "Flask", "DevOps"]
    },
    {
        year: "Sep 2025",
        role: "LLM Researcher",
        company: "DeepSeek Fine-Tuning",
        description: "Fine-tuned DeepSeek-7B on technical datasets using PEFT/LoRA. Improved response accuracy by 25% and optimized memory usage by 40% for consumer-grade GPUs.",
        skills: ["PyTorch", "Transformers", "LoRA", "DeepSeek", "LLMs"]
    },
    {
        year: "Aug 2025 — Oct 2025",
        role: "Computer Vision Engineer",
        company: "Real-Time Traffic System",
        description: "Developed a vehicle detection system using YOLOv8 and OpenCV processing 30+ FPS. Achieved 92% accuracy across varying lighting conditions for edge deployment.",
        skills: ["OpenCV", "YOLOv8", "Python", "Computer Vision"]
    },
    {
        year: "2025",
        role: "Oracle Certified Professional",
        company: "Certifications",
        description: "Achieved 'Generative AI Professional' and 'Data Science Professional' certifications, validating expertise in modern AI architectures and data pipelines.",
        skills: ["Generative AI", "Data Science", "Oracle Cloud"]
    },
    {
        year: "2022 — 2026",
        role: "B.Tech Computer Science",
        company: "Bajaj Institute of Technology",
        description: "Specializing in AI/ML and Cloud Computing. Global Finalist in HENNGE Internship Challenge. Participant in Flipkart GRID 7.0 & AWS AI Agent Hackathon.",
        skills: ["C++", "Data Structures", "Algorithms", "System Design"]
    }
];

const allSkills = Array.from(new Set(timelineData.flatMap(item => item.skills)));

export default function Timeline() {
    const [activeSkills, setActiveSkills] = useState<string[]>([]);

    return (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* Sidebar - Skills */}
            <div className="lg:col-span-1">
                <div className="sticky top-32">
                    <h3 className="mb-6 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">Skillset</h3>
                    <div className="flex flex-wrap gap-3">
                        {allSkills.map(skill => (
                            <span
                                key={skill}
                                className={clsx(
                                    "rounded-full border px-4 py-2 text-sm transition-all duration-300",
                                    activeSkills.includes(skill)
                                        ? "border-white bg-white text-black scale-105"
                                        : "border-neutral-800 bg-neutral-900 text-neutral-500"
                                )}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content - Timeline */}
            <div className="lg:col-span-2 space-y-12">
                {timelineData.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        onMouseEnter={() => setActiveSkills(item.skills)}
                        onMouseLeave={() => setActiveSkills([])}
                        className="group relative border-l border-neutral-800 pl-8 transition-colors hover:border-white/50"
                    >
                        <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-neutral-800 transition-colors group-hover:bg-white" />

                        <span className="font-mono text-xs text-neutral-500">{item.year}</span>
                        <h4 className="mt-2 text-2xl font-serif text-foreground">{item.role}</h4>
                        <p className="text-sm font-medium text-neutral-400">{item.company}</p>
                        <p className="mt-4 max-w-lg leading-relaxed text-neutral-400 group-hover:text-neutral-200 transition-colors">
                            {item.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
