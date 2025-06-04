'use client'

import { useState, useEffect } from 'react'
import { Board } from '@/types'
import KanbanBoard from '@/components/KanbanBoard'

export default function HomePage() {
    const [boards, setBoards] = useState<Board[]>([])
    const [selectedBoardId, setSelectedBoardId] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchBoards()
    }, [])

    const fetchBoards = async () => {
        try {
            const response = await fetch('/api/boards')
            if (response.ok) {
                const boardsData = await response.json()
                setBoards(boardsData)

                // Select the first board by default or create a default board if none exist
                if (boardsData.length > 0) {
                    setSelectedBoardId(boardsData[0].id)
                } else {
                    await createDefaultBoard()
                }
            }
        } catch (error) {
            console.error('Error fetching boards:', error)
        } finally {
            setLoading(false)
        }
    }

    const createDefaultBoard = async () => {
        try {
            const response = await fetch('/api/boards', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: 'My Tasks',
                    description: 'Default task board'
                })
            })

            if (response.ok) {
                const newBoard = await response.json()
                setBoards([newBoard])
                setSelectedBoardId(newBoard.id)
            }
        } catch (error) {
            console.error('Error creating default board:', error)
        }
    }

    const selectedBoard = boards.find(board => board.id === selectedBoardId)

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading your tasks...</p>
                </div>
            </div>
        )
    }

    if (!selectedBoard) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to TimeTracker</h1>
                    <p className="text-gray-600 mb-6">Your task board is being set up...</p>
                    <button
                        onClick={createDefaultBoard}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Create Board
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-semibold text-gray-900">TimeTracker</h1>
                            {boards.length > 1 && (
                                <select
                                    value={selectedBoardId || ''}
                                    onChange={(e) => setSelectedBoardId(e.target.value)}
                                    className="ml-6 border border-gray-300 rounded-md px-3 py-1 text-sm"
                                >
                                    {boards.map(board => (
                                        <option key={board.id} value={board.id}>
                                            {board.name}
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>

                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-500">
                                {selectedBoard.tasks?.length || 0} tasks
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            <main>
                <KanbanBoard
                    board={selectedBoard}
                    onUpdateBoard={fetchBoards}
                />
            </main>
        </div>
    )
} 