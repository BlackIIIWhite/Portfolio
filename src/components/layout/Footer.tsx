"use client";

import React from "react";

export default function Footer() {
    return (
        <footer className="relative bg-background text-foreground py-20 px-6 md:px-20 overflow-hidden">

            {/* Education Section */}
            <div className="mb-32 border-t border-neutral-800 pt-10">
                <h3 className="mb-8 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">Education</h3>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                        <h4 className="text-2xl font-serif">Bajaj Institute of Technology, Wardha</h4>
                        <p className="text-neutral-400">B.Tech Computer Science</p>
                    </div>
                    <div className="text-right">
                        <p className="font-mono text-lg">2022 — 2026</p>
                    </div>
                </div>
            </div>

            {/* Footer Content */}
            <div className="flex flex-col gap-10">
                <h2 className="text-6xl md:text-9xl font-serif tracking-tighter leading-none hover:italic transition-all duration-500 cursor-pointer">
                    Let's Connect.
                </h2>

                <div className="flex flex-col md:flex-row justify-between items-end gap-10 mt-10">
                    <div className="flex gap-8">
                        <a href="https://www.linkedin.com/in/amitagrahariofficial/" target="_blank" rel="noopener noreferrer" className="font-mono uppercase tracking-widest text-sm hover:text-white dark:hover:text-neutral-300 transition-colors">LinkedIn</a>
                        <a href="https://github.com/BlackIIIWhite" target="_blank" rel="noopener noreferrer" className="font-mono uppercase tracking-widest text-sm hover:text-white dark:hover:text-neutral-300 transition-colors">GitHub</a>
                        <a href="#" className="font-mono uppercase tracking-widest text-sm hover:text-white dark:hover:text-neutral-300 transition-colors">Twitter</a>
                    </div>

                    <div className="text-right">
                        <a href="mailto:agrahariamitindus45@gmail.com" className="text-xl md:text-3xl hover:underline decoration-1 underline-offset-4">
                            agrahariamitindus45@gmail.com
                        </a>
                        <p className="mt-2 text-xs text-neutral-600">
                            &copy; 2026 Amit Agrahari. Built with Next.js, R3F & GSAP.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
