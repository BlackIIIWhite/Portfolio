"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    link?: string;
    className?: string;
}

export default function ProjectCard({ title, description, tags, link = "#", className }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-colors hover:bg-white/10 ${className}`}
        >
            {/* Content */}
            <div className="relative z-10">
                <h3 className="mb-2 text-2xl font-serif font-medium text-foreground">{title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-neutral-400">{description}</p>

                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs font-mono text-neutral-500">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Button Reveal */}
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <Link
                    href={link}
                    className="translate-y-4 rounded-full border border-white px-6 py-2 font-mono text-sm uppercase tracking-widest text-white transition-transform duration-300 hover:bg-white hover:text-black group-hover:translate-y-0"
                >
                    View Code
                </Link>
            </div>

            {/* Glow Effect */}
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/5 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
        </motion.div>
    );
}
