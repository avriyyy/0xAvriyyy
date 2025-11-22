"use client";

import { Project } from "@/data/projects";
import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="group relative glass rounded-2xl overflow-hidden border border-white/5 hover:border-red-500/30 transition-colors duration-500"
        >
            {/* Image Placeholder / Gradient */}
            <div className="h-48 bg-gradient-to-br from-red-900/20 to-black relative overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                {/* You would typically use Next.js Image here */}
                <div className="absolute inset-0 flex items-center justify-center text-red-500/20 font-bold text-4xl uppercase tracking-widest select-none">
                    {project.title.substring(0, 2)}
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                        {project.title}
                    </h3>
                    <div className="flex gap-2">
                        <Link href={project.link} className="p-2 bg-white/5 rounded-full hover:bg-red-600 hover:text-white transition-colors text-gray-400">
                            <ExternalLink className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                    {project.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-6">
                    <div className="flex justify-between text-xs text-gray-500 mb-2">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-red-600 rounded-full"
                        />
                    </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                        <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Documentation Link */}
                <div className="pt-4 border-t border-white/5">
                    <p className="text-xs text-gray-500 mb-2">Latest Update:</p>
                    <div className="flex items-start gap-2 text-sm text-gray-300">
                        <FileText className="w-4 h-4 mt-0.5 text-red-500" />
                        <p className="line-clamp-2 text-xs leading-relaxed opacity-80">
                            {project.docs}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
