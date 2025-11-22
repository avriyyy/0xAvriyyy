"use client";

import { motion } from "framer-motion";
import { Edit, Trash2 } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectListProps {
    projects: Project[];
    onEdit: (project: Project) => void;
    onDelete: (id: string) => void;
}

export default function ProjectList({ projects, onEdit, onDelete }: ProjectListProps) {
    if (projects.length === 0) {
        return (
            <div className="text-center py-12 text-gray-400">
                <p>No projects yet. Add your first project!</p>
            </div>
        );
    }

    return (
        <div className="grid gap-4">
            {projects.map((project, index) => (
                <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-4 border border-white/10 hover:border-red-500/30 transition-colors"
                >
                    <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                            <p className="text-gray-400 text-sm mb-3 line-clamp-2">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-3">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-4 text-sm">
                                <span className="text-gray-400">
                                    Progress: <span className="text-red-400 font-medium">{project.progress}%</span>
                                </span>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-red-400 hover:text-red-300 transition-colors"
                                >
                                    View Link →
                                </a>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => onEdit(project)}
                                className="p-2 bg-blue-600/20 border border-blue-500/30 rounded-lg text-blue-400 hover:bg-blue-600/30 transition-colors"
                                title="Edit"
                            >
                                <Edit className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => {
                                    if (confirm("Are you sure you want to delete this project?")) {
                                        onDelete(project.id);
                                    }
                                }}
                                className="p-2 bg-red-600/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-600/30 transition-colors"
                                title="Delete"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
