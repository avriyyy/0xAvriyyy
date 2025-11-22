"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import ProjectCard from "@/components/projects/ProjectCard";
import Footer from "@/components/layout/Footer";
import { getProjects, Project } from "@/data/projects";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProjects();
      setProjects(data);
    };
    fetchData();
  }, []);

  return (
    <main className="min-h-screen relative">
      <Navbar />

      <Hero />

      <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Featured <span className="text-red-500">Projects</span></h2>
          <div className="h-1 w-20 bg-red-600 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
