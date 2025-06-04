'use client'

import { useState, useEffect } from 'react'
import { Task, TaskStatus, Board } from '@/types'
import TaskCard from './TaskCard'
import AddTaskForm from './AddTaskForm'
import { Plus } from 'lucide-react'

interface KanbanBoardProps {
    board: Board
    onUpdateBoard: () => void
}

export default function KanbanBoard({ board, onUpdateBoard }: KanbanBoardProps) {
    const [tasks, setTasks] = useState<Task[]>(board.tasks || [])
    const [activeTimer, setActiveTimer] = useState<string | null>(null)
    const [showAddTask, setShowAddTask] = useState<{ [key: string]: boolean }>({})

    useEffect(() => {
        setTasks(board.tasks || [])
    }, [board.tasks])

    const columns = [
        { status: TaskStatus.TODO, title: 'To Do', color: 'bg-gray-100' },
        { status: TaskStatus.IN_PROGRESS, title: 'In Progress', color: 'bg-blue-100' },
        { status: TaskStatus.IN_REVIEW, title: 'In Review', color: 'bg-yellow-100' },
        { status: TaskStatus.DONE, title: 'Done', color: 'bg-green-100' }
    ]

    const getTasksByStatus = (status: TaskStatus) => {
        return tasks.filter(task => task.status === status)
            .sort((a, b) => a.position - b.position)
    }

    const handleUpdateTask = async (taskId: string, updates: Partial<Task>) => {
        try {
            const response = await fetch(`/api/tasks/${taskId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updates)
            })

            if (response.ok) {
                const updatedTask = await response.json()
                setTasks(prev => prev.map(task =>
                    task.id === taskId ? { ...task, ...updatedTask } : task
                ))
            }
        } catch (error) {
            console.error('Error updating task:', error)
        }
    }

    const handleStartTimer = async (taskId: string) => {
        try {
            setActiveTimer(taskId)

            const response = await fetch('/api/time-entries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    taskId,
                    startTime: new Date().toISOString()
                })
            })

            if (!response.ok) {
                setActiveTimer(null)
            }
        } catch (error) {
            console.error('Error starting timer:', error)
            setActiveTimer(null)
        }
    }

    const handleStopTimer = async (taskId: string) => {
        try {
            setActiveTimer(null)

            // Get the active time entry and update it with end time
            const response = await fetch(`/api/time-entries?taskId=${taskId}`)
            const timeEntries = await response.json()

            const activeEntry = timeEntries.find((entry: any) => !entry.endTime)

            if (activeEntry) {
                await fetch('/api/time-entries', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        taskId,
                        startTime: activeEntry.startTime,
                        endTime: new Date().toISOString()
                    })
                })

                onUpdateBoard()
            }
        } catch (error) {
            console.error('Error stopping timer:', error)
        }
    }

    const handleAddTask = async (taskData: any) => {
        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...taskData,
                    boardId: board.id
                })
            })

            if (response.ok) {
                const newTask = await response.json()
                setTasks(prev => [...prev, newTask])
                setShowAddTask({})
            }
        } catch (error) {
            console.error('Error adding task:', error)
        }
    }

    const toggleAddTask = (status: TaskStatus) => {
        setShowAddTask(prev => ({
            ...prev,
            [status]: !prev[status]
        }))
    }

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">{board.name}</h1>
                {board.description && (
                    <p className="text-gray-600 mt-1">{board.description}</p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {columns.map(column => (
                    <div key={column.status} className="kanban-column">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full ${column.color}`} />
                                <h2 className="font-semibold text-gray-700">{column.title}</h2>
                                <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
                                    {getTasksByStatus(column.status).length}
                                </span>
                            </div>

                            <button
                                onClick={() => toggleAddTask(column.status)}
                                className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                            >
                                <Plus size={16} className="text-gray-500" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            {getTasksByStatus(column.status).map(task => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onUpdateTask={handleUpdateTask}
                                    onStartTimer={handleStartTimer}
                                    onStopTimer={handleStopTimer}
                                    activeTimer={activeTimer}
                                />
                            ))}

                            {showAddTask[column.status] && (
                                <AddTaskForm
                                    status={column.status}
                                    onSubmit={handleAddTask}
                                    onCancel={() => toggleAddTask(column.status)}
                                />
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
} 