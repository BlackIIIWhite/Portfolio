"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const frameCount = 191; // 0 to 191
const images: HTMLImageElement[] = [];

export default function Hero() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;

        // Check if images are already loaded (hot reload)
        if (images.length === frameCount + 1) {
            setImagesLoaded(true);
            return;
        }

        for (let i = 0; i <= frameCount; i++) {
            const img = new Image();
            img.src = `/frames/frame_${i}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount >= frameCount) {
                    setImagesLoaded(true);
                }
            };
            images[i] = img;
        }
    }, []);

    // Canvas Animation
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || !containerRef.current) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (!context) return;

        const frameObject = { frame: 0 };

        // Render Frame Function (Moved up to fix hoisting/initialization)
        const renderFrame = (index: number) => {
            const img = images[Math.round(index)];
            if (!img) return;

            // Cover logic (object-fit: cover)
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        // Set canvas dimensions
        const updateDimensions = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(0); // Initial render
        };

        updateDimensions();
        window.addEventListener("resize", updateDimensions);

        // GSAP ScrollTrigger
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "200% bottom", // Scroll distance to scrub through frames
                scrub: 0.5,
                pin: true,
                // markers: true, // debug
            }
        });

        tl.to(frameObject, {
            frame: frameCount,
            snap: "frame",
            ease: "none",
            onUpdate: () => renderFrame(frameObject.frame)
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
            window.removeEventListener("resize", updateDimensions);
        };
    }, [imagesLoaded]);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-background text-foreground">
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-0 h-full w-full object-cover opacity-60" // Reduced opacity for text legibility
            />

            <div className="relative z-10 flex h-full flex-col justify-center px-4 md:px-20">
                <div className="mix-blend-difference">
                    <motion.h1
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
                        className="font-serif text-6xl md:text-9xl leading-none tracking-tighter"
                    >
                        Amit Agrahari
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="mt-6 flex flex-col gap-2 md:mt-10"
                    >
                        <p className="font-mono text-sm md:text-lg text-neutral-400">
                            [ Senior Computer Engineering Student ]
                        </p>
                        <p className="max-w-xl font-sans text-xl md:text-2xl leading-relaxed opacity-80">
                            "Forging intelligence from raw data, building the future of logic."
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="absolute bottom-10 left-0 w-full text-center">
                <span className="font-mono text-xs uppercase tracking-widest opacity-40">Scroll to Explore</span>
            </div>
        </section>
    );
}
