"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import clsx from "clsx";

export default function Navbar() {
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" }
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={clsx(
                "fixed top-0 left-0 z-40 w-full px-6 py-4 md:px-10 md:py-6",
                "flex items-center justify-between",
                "mix-blend-difference text-[#ececec]"
            )}
        >
            <Link href="/" className="text-sm font-mono uppercase tracking-widest font-bold">
                Amit Agrahari
            </Link>

            <nav className="flex gap-6 md:gap-10 text-sm font-sans font-medium">
                <Link href="/projects" className="hover:opacity-50 transition-opacity">Work</Link>
                <Link href="/resume" className="hover:opacity-50 transition-opacity">Resume</Link>
                <a href="mailto:agrahariamitindus45@gmail.com" className="hover:opacity-50 transition-opacity">Contact</a>
            </nav>
        </motion.header>
    );
}
