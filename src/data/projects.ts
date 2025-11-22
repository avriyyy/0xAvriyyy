export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    image: string;
    link: string;
    progress: number;
    docs: string;
    created_at?: string;
}

export async function getProjects(): Promise<Project[]> {
    if (typeof window === "undefined") return [];

    try {
        const res = await fetch('/api/projects', { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch projects');
        return res.json();
    } catch (error) {
        console.error('Error fetching projects:', error);
        return [];
    }
}
