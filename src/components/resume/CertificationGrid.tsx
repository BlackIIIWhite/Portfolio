"use client";

import React from "react";
import { motion } from "framer-motion";

const awards = [
    {
        title: "Oracle Certified Pro",
        category: "Generative AI Professional (2025)",
        icon: "✦"
    },
    {
        title: "Oracle Certified Pro",
        category: "Data Science Professional (2025)",
        icon: "◈"
    },
    {
        title: "Open Source Creator",
        category: "Dapropy: Built & Published Library",
        icon: "★"
    },
    {
        title: "Cleared Round 2",
        category: "Flipkart GRID 6.0 & AWS AI Hackathon",
        icon: "⚡"
    }
];

export default function CertificationGrid() {
    return (
        <section className="mb-20">
            <h3 className="mb-10 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">Honors & Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {awards.map((award, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="group flex items-center justify-between rounded-md border border-neutral-800 bg-neutral-900/50 p-6 transition-all hover:border-neutral-600 hover:bg-neutral-800"
                    >
                        <div>
                            <h4 className="text-xl font-serif text-white group-hover:text-primary transition-colors">{award.title}</h4>
                            <p className="text-sm text-neutral-400 font-mono mt-1">{award.category}</p>
                        </div>
                        <span className="text-2xl text-neutral-600 group-hover:text-white transition-colors">{award.icon}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
