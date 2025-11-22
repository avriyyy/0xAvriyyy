"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LogOut, Plus } from "lucide-react";
import LoginForm from "@/components/admin/LoginForm";
import ProjectForm from "@/components/admin/ProjectForm";
import ProjectList from "@/components/admin/ProjectList";
import { getProjects, Project } from "@/data/projects";

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [projects, setProjects] = useState<Project[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | undefined>();
    const router = useRouter();

    useEffect(() => {
        // Check authentication
        const auth = localStorage.getItem("admin_auth");
        setIsAuthenticated(auth === "true");

        // Load projects
        if (auth === "true") {
            loadProjects();
        }
    }, []);

    const loadProjects = async () => {
        const data = await getProjects();
        setProjects(data);
    };

    const handleLogin = () => {
        setIsAuthenticated(true);
        loadProjects();
    };

    const handleLogout = () => {
        localStorage.removeItem("admin_auth");
        setIsAuthenticated(false);
        router.push("/");
    };

    const handleSaveProject = (project: Project) => {
        // Reload projects to get the latest state from server
        loadProjects();
        setShowForm(false);
        setEditingProject(undefined);
    };

    const handleEditProject = (project: Project) => {
        setEditingProject(project);
        setShowForm(true);
    };

    const handleDeleteProject = async (id: string) => {
        if (confirm("Are you sure you want to delete this project?")) {
            try {
                await fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
                loadProjects();
            } catch (error) {
                console.error("Failed to delete project", error);
                alert("Failed to delete project");
            }
        }
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingProject(undefined);
    };

    if (!isAuthenticated) {
        return <LoginForm onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-between items-center mb-8"
                >
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                        <p className="text-gray-400">Manage your portfolio projects</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </motion.div>

                {showForm ? (
                    <ProjectForm
                        project={editingProject}
                        onSave={handleSaveProject}
                        onCancel={handleCancelForm}
                    />
                ) : (
                    <div className="space-y-6">
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={() => setShowForm(true)}
                            className="w-full py-4 glass rounded-xl border border-white/10 hover:border-red-500/30 text-white font-medium flex items-center justify-center gap-2 transition-colors group"
                        >
                            <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            Add New Project
                        </motion.button>

                        <ProjectList
                            projects={projects}
                            onEdit={handleEditProject}
                            onDelete={handleDeleteProject}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
