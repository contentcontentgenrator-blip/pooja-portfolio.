import Image from "next/image";
import type { Project } from "@/data/profile";

// Product screenshot of a project (files live in /public/projects).
export default function ProjectShot({ project, preload = false }: { project: Project; preload?: boolean }) {
  return (
    <div className="shot">
      <Image
        src={project.image}
        alt={project.imageAlt}
        width={1200}
        height={800}
        sizes="(max-width: 900px) 100vw, 600px"
        preload={preload}
      />
    </div>
  );
}
