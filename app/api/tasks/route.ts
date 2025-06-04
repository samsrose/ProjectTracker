import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const tasks = await prisma.task.findMany({
            include: {
                timeEntries: true,
                board: true
            },
            orderBy: {
                position: 'asc'
            }
        })

        return NextResponse.json(tasks)
    } catch (error) {
        console.error('Error fetching tasks:', error)
        return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { title, description, priority, dueDate, estimatedHours, boardId, tags } = body

        // Get the current max position for the board
        const maxPosition = await prisma.task.aggregate({
            where: { boardId },
            _max: { position: true }
        })

        const task = await prisma.task.create({
            data: {
                title,
                description,
                priority: priority || 'MEDIUM',
                dueDate: dueDate ? new Date(dueDate) : undefined,
                estimatedHours,
                boardId,
                tags: tags || [],
                position: (maxPosition._max.position || 0) + 1
            },
            include: {
                timeEntries: true,
                board: true
            }
        })

        return NextResponse.json(task, { status: 201 })
    } catch (error) {
        console.error('Error creating task:', error)
        return NextResponse.json({ error: 'Failed to create task' }, { status: 500 })
    }
} 