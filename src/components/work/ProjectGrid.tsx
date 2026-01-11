"use client";

import React from "react";
import ProjectCard from "./ProjectCard";

const projects = [
    {
        title: "Quiz-Project",
        description: "Real-time assessment platform with adaptive difficulty and analytics dashboard.",
        tags: ["React", "Node.js", "Socket.io"],
        link: "https://github.com/BlackIIIWhite/Quiz-Project"
    },
    {
        title: "Dapropy",
        description: "Data Preprocessing simplified. A comprehensive library for cleaning and preparing datasets for ML pipelines.",
        tags: ["Python", "ML", "Data Engineering"],
        link: "https://github.com/BlackIIIWhite/Dapropy"
    },
    {
        title: "Car-counter",
        description: "Real-time vehicle detection and counting system using OpenCV and YOLO.",
        tags: ["Python", "OpenCV", "YOLO"],
        link: "https://github.com/BlackIIIWhite/Car-counter"
    },
    {
        title: "aws-deployer-agent",
        description: "Automated agent that provisions and manages AWS resources using natural language commands.",
        tags: ["AWS", "LLM", "DevOps"],
        link: "https://github.com/BlackIIIWhite/aws-deployer-agent"
    },
    {
        title: "Fine-Tune",
        description: "A collection of fine-tuned models optimized for specific coding tasks and logic reasoning.",
        tags: ["LLM", "Fine-tuning", "Transformers"],
        link: "https://github.com/BlackIIIWhite/Fine-Tune"
    },
    {
        title: "People-Counter",
        description: "Crowd density analysis and footfall tracking for retail environments.",
        tags: ["Computer Vision", "AI", "Analytics"],
        link: "https://github.com/BlackIIIWhite/People-Counter"
    },
    {
        title: "Find-leads",
        description: "Automated scraper and lead generation tool for B2B prospecting.",
        tags: ["Automation", "Scraping", "Data Mining"],
        link: "https://github.com/BlackIIIWhite/Find-leads"
    },
    {
        title: "volume-control-using-hand-gesture",
        description: "Control system volume using hand gestures via webcam.",
        tags: ["MediaPipe", "Gesture Control", "Python"],
        link: "https://github.com/BlackIIIWhite/volume-control-using-hand-gesture"
    },
    {
        title: "Lab_prolog",
        description: "Logic programming assignments and knowledge base systems.",
        tags: ["Prolog", "Logic", "AI"],
        link: "https://github.com/BlackIIIWhite/Lab_prolog"
    },
    {
        title: "plant-disease",
        description: "Deep learning model to detect and classify plant diseases from leaf images.",
        tags: ["TensorFlow", "Deep Learning", "Agriculture"],
        link: "https://github.com/BlackIIIWhite/plant-disease"
    },
    {
        title: "blood-cells",
        description: "Medical image analysis for blood cell classification and counting.",
        tags: ["Medical AI", "CNN", "Image Processing"],
        link: "https://github.com/BlackIIIWhite/blood-cells"
    },
    {
        title: "chatbot",
        description: "Conversational agent built with NLP techniques for customer support.",
        tags: ["NLP", "Fine-tuning", "React"],
        link: "https://github.com/BlackIIIWhite/chatbot"
    }
];

export default function ProjectGrid() {
    return (
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 space-y-6">
            {projects.map((project, i) => (
                <div key={i} className="break-inside-avoid">
                    <ProjectCard {...project} />
                </div>
            ))}
        </div>
    );
}
