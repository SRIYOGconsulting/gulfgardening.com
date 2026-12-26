"use client";

import type { Project } from "../../../types/projectsInterface";
import { useState } from "react";
import "./ProjectCard.css";
import Image from "next/image";

export default function ProjectCard({ project }: { project: Project }) {
    const fallback = "/images/projects/resort.webp";
    const [imageSrc, setImageSrc] = useState(project.img);

    const handleError = () => {
        if (imageSrc !== fallback) {
            setImageSrc(fallback);
        }
    };

    return (
        <article className="project-card">
            <div className="project-img">
                <Image
                    src={imageSrc}
                    alt={project.title}
                    width={1200}
                    height={800}
                    loading="lazy"
                    onError={handleError}
                />
            </div>
            <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.text}</p>
            </div>
        </article>
    );
}
