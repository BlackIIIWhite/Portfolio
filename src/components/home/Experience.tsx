"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="relative flex min-h-screen w-full items-center justify-center bg-background px-4 py-20 md:px-20">
            <div className="grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

                {/* Visual / Image Side */}
                <div className="relative h-[60vh] w-full overflow-hidden rounded-lg bg-neutral-900 border border-neutral-800">
                    {/* Case Study Visual */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/ai_hardware_chip.png"
                            alt="AI Hardware Chip"
                            fill
                            className="object-cover opacity-80"
                        />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                    {/* Abstract overlay */}
                    <motion.div
                        style={{ y }}
                        className="absolute -top-20 -left-20 h-full w-full bg-white/5 blur-3xl rounded-full mix-blend-overlay"
                    />
                </div>

                {/* Content Side - Parallaxed */}
                <motion.div style={{ y }} className="flex flex-col justify-center">
                    <h3 className="mb-4 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">Featured Case Study</h3>
                    <h2 className="mb-8 text-4xl md:text-5xl font-serif leading-tight">
                        Freelance LLM Architect: <br />
                        <span className="text-neutral-400">Secure Code Generation System.</span>
                    </h2>

                    <div className="prose prose-invert prose-lg text-neutral-300">
                        <p className="mb-6">
                            Commissioned to solve a critical academic integrity challenge: the aggressive and unregulated use of generic AI in coding education.
                            The client required a controlled environment.
                        </p>
                        <p>
                            I architected and fine-tuned a custom Large Language Model (LLM) specifically for code generation, review, and optimization.
                            I deployed this model on AWS SageMaker, creating a secure API endpoint that limits scope while enhancing student logic,
                            strictly bypassing generic APIs like OpenAI or Gemini to ensure data sovereignty.
                        </p>
                    </div>

                    <div className="mt-10 flex gap-4">
                        <span className="rounded-full border border-neutral-800 px-4 py-2 text-xs font-mono text-neutral-400">AWS SageMaker</span>
                        <span className="rounded-full border border-neutral-800 px-4 py-2 text-xs font-mono text-neutral-400">LLM Fine-tuning</span>
                        <span className="rounded-full border border-neutral-800 px-4 py-2 text-xs font-mono text-neutral-400">Python</span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
