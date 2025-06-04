import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { taskId, startTime, endTime, description } = body

        let duration: number | undefined
        if (startTime && endTime) {
            const start = new Date(startTime)
            const end = new Date(endTime)
            duration = (end.getTime() - start.getTime()) / (1000 * 60 * 60) // hours
        }

        const timeEntry = await prisma.timeEntry.create({
            data: {
                taskId,
                startTime: new Date(startTime),
                endTime: endTime ? new Date(endTime) : undefined,
                duration,
                description
            }
        })

        return NextResponse.json(timeEntry, { status: 201 })
    } catch (error) {
        console.error('Error creating time entry:', error)
        return NextResponse.json({ error: 'Failed to create time entry' }, { status: 500 })
    }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const taskId = searchParams.get('taskId')

        const timeEntries = await prisma.timeEntry.findMany({
            where: taskId ? { taskId } : {},
            include: {
                task: true
            },
            orderBy: {
                startTime: 'desc'
            }
        })

        return NextResponse.json(timeEntries)
    } catch (error) {
        console.error('Error fetching time entries:', error)
        return NextResponse.json({ error: 'Failed to fetch time entries' }, { status: 500 })
    }
} 