// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' })

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
    try {
        // Test the connection
        console.log('Testing database connection...')
        console.log('Using DATABASE_URL:', process.env.DATABASE_URL)

        // Create a default board if none exists
        const existingBoards = await prisma.board.findMany()

        if (existingBoards.length === 0) {
            console.log('Creating default board...')
            const defaultBoard = await prisma.board.create({
                data: {
                    name: 'My Tasks',
                    description: 'Default task board for getting started'
                }
            })
            console.log('Default board created:', defaultBoard.name)

            // Create some sample tasks
            console.log('Creating sample tasks...')
            await prisma.task.create({
                data: {
                    title: 'Welcome to TimeTracker',
                    description: 'This is your first task! Click on it to expand and see more details.',
                    status: 'TODO',
                    priority: 'MEDIUM',
                    boardId: defaultBoard.id,
                    position: 1,
                    tags: ['welcome', 'getting-started']
                }
            })

            await prisma.task.create({
                data: {
                    title: 'Try the time tracker',
                    description: 'Click the Start button to begin tracking time on this task.',
                    status: 'TODO',
                    priority: 'HIGH',
                    boardId: defaultBoard.id,
                    position: 2,
                    estimatedHours: 0.5,
                    tags: ['time-tracking']
                }
            })

            console.log('Sample tasks created!')
        } else {
            console.log('Database already has boards:', existingBoards.length)
        }

        console.log('Database setup completed successfully!')
    } catch (error) {
        console.error('Database setup failed:', error)
    } finally {
        await prisma.$disconnect()
    }
}

main() 