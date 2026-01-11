"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);

    const text = "Final-year Computer Engineering student at Bajaj Institute of Technology (Exp. 2026). Specializing in AI agents, LLM Fine-tuning, and Cloud Architecture.";
    const words = text.split(" ");

    return (
        <section ref={containerRef} className="relative flex min-h-[50vh] w-full items-center justify-center bg-background px-6 py-24 md:py-40">
            <div className="max-w-4xl text-center">
                <h2 className="mb-10 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">About Me</h2>

                <p className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-2xl md:text-4xl lg:text-5xl font-serif leading-tight text-foreground">
                    {words.map((word, i) => (
                        <span key={i} className="relative overflow-hidden">
                            <motion.span
                                initial={{ y: "100%", opacity: 0 }}
                                whileInView={{ y: "0%", opacity: 1 }}
                                transition={{
                                    duration: 0.5,
                                    delay: i * 0.02,
                                    ease: [0.33, 1, 0.68, 1]
                                }}
                                viewport={{ once: true, margin: "-10%" }}
                                className="inline-block"
                            >
                                {word}
                            </motion.span>
                        </span>
                    ))}
                </p>
            </div>
        </section>
    );
}
