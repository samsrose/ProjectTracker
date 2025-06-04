import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const boards = await prisma.board.findMany({
            include: {
                tasks: {
                    include: {
                        timeEntries: true
                    },
                    orderBy: {
                        position: 'asc'
                    }
                }
            }
        })

        return NextResponse.json(boards)
    } catch (error) {
        console.error('Error fetching boards:', error)
        return NextResponse.json({ error: 'Failed to fetch boards' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { name, description } = body

        const board = await prisma.board.create({
            data: {
                name,
                description
            }
        })

        return NextResponse.json(board, { status: 201 })
    } catch (error) {
        console.error('Error creating board:', error)
        return NextResponse.json({ error: 'Failed to create board' }, { status: 500 })
    }
} 