import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json()
        const { title, description, status, priority, dueDate, estimatedHours, position, tags } = body

        const task = await prisma.task.update({
            where: { id: params.id },
            data: {
                ...(title && { title }),
                ...(description !== undefined && { description }),
                ...(status && { status }),
                ...(priority && { priority }),
                ...(dueDate !== undefined && { dueDate: dueDate ? new Date(dueDate) : null }),
                ...(estimatedHours !== undefined && { estimatedHours }),
                ...(position !== undefined && { position }),
                ...(tags !== undefined && { tags })
            },
            include: {
                timeEntries: true,
                board: true
            }
        })

        return NextResponse.json(task)
    } catch (error) {
        console.error('Error updating task:', error)
        return NextResponse.json({ error: 'Failed to update task' }, { status: 500 })
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await prisma.task.delete({
            where: { id: params.id }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting task:', error)
        return NextResponse.json({ error: 'Failed to delete task' }, { status: 500 })
    }
} 