"use client";

import React from "react";
import { motion } from "framer-motion";

const metrics = [
    { label: "PyPI Downloads", value: "500+", sub: "for Dapropy Library" },
    { label: "Model Accuracy", value: "25%", sub: "Boost via Fine-Tuning" },
    { label: "Deployment Time", value: "97%", sub: "Reduction (20m to 30s)" },
    { label: "Inference Speed", value: "30+", sub: "FPS on Edge Devices" },
];

export default function KeyMetrics() {
    return (
        <section className="mb-20 grid grid-cols-2 gap-6 md:grid-cols-4 border-y border-neutral-800 py-10">
            {metrics.map((m, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center md:text-left"
                >
                    <h3 className="text-4xl md:text-5xl font-serif text-white mb-2">{m.value}</h3>
                    <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-1">{m.label}</p>
                    <p className="text-sm text-neutral-400">{m.sub}</p>
                </motion.div>
            ))}
        </section>
    );
}
