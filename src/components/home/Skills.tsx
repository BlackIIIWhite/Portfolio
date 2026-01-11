"use client";

import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Environment } from "@react-three/drei";
import * as THREE from "three";

const skills = [
    "Python", "LangChain", "RAG",
    "Agentic AI", "Power BI", "AWS",
    "Oracle Cloud"
];

function SkillPill({ text, position, color }: { text: string; position: [number, number, number]; color: string }) {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHovered] = useState(false);

    useFrame(() => {
        if (!meshRef.current) return;
        // Subtle additional rotation
        meshRef.current.rotation.y += 0.002;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <group
                ref={meshRef}
                position={position}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                scale={hovered ? 1.1 : 1}
            >
                {/* Capsule Geometry is not standard until recent Three, we can use a Cylinder with spherical ends or a rounded box */}
                {/* Using a simple rounded visual for the "pill" */}

                {/* Text */}
                <Text
                    fontSize={0.4}
                    color="#ececec"
                    anchorX="center"
                    anchorY="middle"
                    position={[0, 0, 0.55]} // Move text slightly forward
                >
                    {text}
                </Text>

                {/* The Pill Body */}
                <mesh rotation={[0, 0, Math.PI / 2]}>
                    <capsuleGeometry args={[0.3, 2.5, 4, 8]} />
                    <meshPhysicalMaterial
                        color={hovered ? "#333" : "#1a1a1a"}
                        roughness={0.2}
                        metalness={0.8}
                        transparent
                        opacity={0.8}
                        transmission={0.5}
                        thickness={1}
                        clearcoat={1}
                    />
                </mesh>

                {/* Border/Wireframe effect */}
                <mesh rotation={[0, 0, Math.PI / 2]}>
                    <capsuleGeometry args={[0.305, 2.5, 4, 8]} />
                    <meshBasicMaterial wireframe color="#444" transparent opacity={0.1} />
                </mesh>
            </group>
        </Float>
    );
}
// Note: capsuleGeometry needs to be rotated to be horizontal.
// Actually, `Text` is 2D in 3D space.
// A simpler "Force Directed" look might be better achieved with just Text logic or simplified shapes.
// Let's retry: Just `Text` components floating in space, maybe with a small backing.

function Scene() {
    return (
        <>
            <Environment preset="city" />
            <group>
                {skills.map((skill, i) => {
                    // Distribute randomly or spirally
                    const phi = Math.acos(-1 + (2 * i) / skills.length);
                    const theta = Math.sqrt(skills.length * Math.PI) * phi;
                    const r = 4;
                    const x = r * Math.cos(theta) * Math.sin(phi);
                    const y = r * Math.sin(theta) * Math.sin(phi);
                    const z = r * Math.cos(phi);

                    return (
                        <SkillPill
                            key={skill}
                            text={skill}
                            position={[x, y * 0.6, z * 0.5]} // Flatten y/z a bit
                            color="#ececec"
                        />
                    );
                })}
            </group>

        </>
    );
}

export default function Skills() {
    return (
        <section className="relative h-[80vh] w-full bg-background overflow-hidden">
            <div className="absolute top-10 left-0 w-full text-center z-10">
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">Tech Ecosystem</h2>
            </div>

            <Canvas camera={{ position: [0, 0, 10], fov: 40 }} dpr={[1, 2]}>
                <Suspense fallback={null}>
                    <Scene />
                </Suspense>
            </Canvas>
        </section>
    );
}
