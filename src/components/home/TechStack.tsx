"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stack = [
    {
        category: "Languages",
        items: ["Python", "C++", "JavaScript", "SQL", "HTML/CSS"],
        description: "Fluency in systems, scripts, and queries."
    },
    {
        category: "AI & Machine Learning",
        items: ["PyTorch", "TensorFlow", "Transformers", "LangChain", "OpenCV", "YOLOv8"],
        description: "Architecting next-gen intelligence."
    },
    {
        category: "Cloud & DevOps",
        items: ["AWS", "Docker", "Git", "Linux", "Boto3"],
        description: "Scalable, resilient infrastructure."
    },
    {
        category: "Data Ecosystem",
        items: ["Pandas", "NumPy", "Scikit-learn", "Tableau"],
        description: "Transforming raw signals into insight."
    }
];

export default function TechStack() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="relative w-full bg-background py-32 px-6 md:px-20 border-t border-neutral-900/50">
            {/* Ambient Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-neutral-800/20 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20"
                >
                    <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-6">Core Competencies</h2>
                    <h3 className="text-5xl md:text-7xl font-serif text-white tracking-tight">
                        Engineering <span className="text-neutral-700">Stack</span>
                    </h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
                    {stack.map((group, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.1 + 0.2, duration: 0.8 }}
                            className="group relative p-8 md:p-10 rounded-2xl bg-neutral-900/30 border border-white/5 hover:border-white/10 transition-colors duration-500 overflow-hidden"
                        >
                            {/* Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-8">
                                    <h4 className="text-3xl font-serif text-white">{group.category}</h4>
                                    <span className="font-mono text-xs text-neutral-600 border border-neutral-800 rounded-full px-3 py-1">0{i + 1}</span>
                                </div>

                                <p className="text-neutral-500 mb-10 font-sans text-sm tracking-wide">{group.description}</p>

                                <div className="flex flex-wrap gap-3">
                                    {group.items.map((item, j) => (
                                        <span
                                            key={j}
                                            className="px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/50 text-neutral-400 text-sm font-medium transition-all duration-300 group-hover:border-neutral-700 group-hover:text-white group-hover:bg-neutral-800"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
