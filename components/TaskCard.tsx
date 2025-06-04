'use client'

import { Task, Priority, TaskStatus } from '@/types'
import { Clock, Calendar, Tag, Play, Square } from 'lucide-react'
import { format } from 'date-fns'
import { useState } from 'react'

interface TaskCardProps {
    task: Task
    onUpdateTask: (taskId: string, updates: Partial<Task>) => void
    onStartTimer: (taskId: string) => void
    onStopTimer: (taskId: string) => void
    activeTimer?: string | null
}

export default function TaskCard({
    task,
    onUpdateTask,
    onStartTimer,
    onStopTimer,
    activeTimer
}: TaskCardProps) {
    const [isExpanded, setIsExpanded] = useState(false)

    const getPriorityClass = (priority: Priority) => {
        switch (priority) {
            case Priority.LOW:
                return 'priority-low'
            case Priority.MEDIUM:
                return 'priority-medium'
            case Priority.HIGH:
                return 'priority-high'
            case Priority.URGENT:
                return 'priority-urgent'
            default:
                return 'priority-medium'
        }
    }

    const getTotalHours = () => {
        return task.timeEntries.reduce((total, entry) => {
            return total + (entry.duration || 0)
        }, 0)
    }

    const isTimerActive = activeTimer === task.id

    return (
        <div className="task-card">
            <div className="flex justify-between items-start mb-2">
                <h3
                    className="font-medium text-gray-900 cursor-pointer flex-1"
                    onClick={() => setIsExpanded(!isExpanded)}
                >
                    {task.title}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityClass(task.priority)}`}>
                    {task.priority}
                </span>
            </div>

            {task.description && isExpanded && (
                <p className="text-sm text-gray-600 mb-3">{task.description}</p>
            )}

            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                {task.dueDate && (
                    <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{format(new Date(task.dueDate), 'MMM dd')}</span>
                    </div>
                )}

                <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{getTotalHours().toFixed(1)}h</span>
                    {task.estimatedHours && (
                        <span className="text-gray-400">/ {task.estimatedHours}h</span>
                    )}
                </div>
            </div>

            {task.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                    {task.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                            <Tag size={10} />
                            {tag}
                        </span>
                    ))}
                </div>
            )}

            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                <select
                    value={task.status}
                    onChange={(e) => onUpdateTask(task.id, { status: e.target.value as TaskStatus })}
                    className="text-xs bg-transparent border-none cursor-pointer text-gray-600"
                >
                    <option value={TaskStatus.TODO}>To Do</option>
                    <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                    <option value={TaskStatus.IN_REVIEW}>In Review</option>
                    <option value={TaskStatus.DONE}>Done</option>
                </select>

                <button
                    onClick={() => isTimerActive ? onStopTimer(task.id) : onStartTimer(task.id)}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${isTimerActive
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                >
                    {isTimerActive ? <Square size={12} /> : <Play size={12} />}
                    {isTimerActive ? 'Stop' : 'Start'}
                </button>
            </div>
        </div>
    )
} 