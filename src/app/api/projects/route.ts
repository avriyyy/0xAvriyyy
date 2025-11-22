import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const projects = await prisma.project.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(projects);
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, description, tags, image, link, progress, docs } = body;

        const project = await prisma.project.create({
            data: {
                title,
                description,
                tags,
                image,
                link,
                progress,
                docs,
            },
        });
        return NextResponse.json(project);
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const { id, title, description, tags, image, link, progress, docs } = body;

        const project = await prisma.project.update({
            where: { id },
            data: {
                title,
                description,
                tags,
                image,
                link,
                progress,
                docs,
            },
        });
        return NextResponse.json(project);
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        if (!id) throw new Error('ID is required');

        await prisma.project.delete({
            where: { id },
        });
        return NextResponse.json({ message: 'Deleted successfully' });
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}
