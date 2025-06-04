'use client'

import { useState } from 'react'
import { TaskStatus, Priority } from '@/types'
import { X, Plus } from 'lucide-react'

interface AddTaskFormProps {
    status: TaskStatus
    onSubmit: (taskData: any) => void
    onCancel: () => void
}

export default function AddTaskForm({ status, onSubmit, onCancel }: AddTaskFormProps) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: Priority.MEDIUM,
        dueDate: '',
        estimatedHours: '',
        tags: [] as string[],
        newTag: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.title.trim()) return

        onSubmit({
            title: formData.title.trim(),
            description: formData.description.trim() || undefined,
            priority: formData.priority,
            status,
            dueDate: formData.dueDate || undefined,
            estimatedHours: formData.estimatedHours ? parseFloat(formData.estimatedHours) : undefined,
            tags: formData.tags
        })

        setFormData({
            title: '',
            description: '',
            priority: Priority.MEDIUM,
            dueDate: '',
            estimatedHours: '',
            tags: [],
            newTag: ''
        })
    }

    const addTag = () => {
        if (formData.newTag.trim() && !formData.tags.includes(formData.newTag.trim())) {
            setFormData(prev => ({
                ...prev,
                tags: [...prev.tags, formData.newTag.trim()],
                newTag: ''
            }))
        }
    }

    const removeTag = (tagToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter(tag => tag !== tagToRemove)
        }))
    }

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900">Add New Task</h3>
                <button
                    onClick={onCancel}
                    className="p-1 hover:bg-gray-100 rounded-full"
                >
                    <X size={16} className="text-gray-500" />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <input
                        type="text"
                        placeholder="Task title..."
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        autoFocus
                    />
                </div>

                <div>
                    <textarea
                        placeholder="Description (optional)..."
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows={2}
                    />
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <select
                            value={formData.priority}
                            onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as Priority }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value={Priority.LOW}>Low Priority</option>
                            <option value={Priority.MEDIUM}>Medium Priority</option>
                            <option value={Priority.HIGH}>High Priority</option>
                            <option value={Priority.URGENT}>Urgent</option>
                        </select>
                    </div>

                    <div>
                        <input
                            type="number"
                            placeholder="Est. hours"
                            value={formData.estimatedHours}
                            onChange={(e) => setFormData(prev => ({ ...prev, estimatedHours: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            min="0"
                            step="0.5"
                        />
                    </div>
                </div>

                <div>
                    <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <div className="flex gap-2 mb-2">
                        <input
                            type="text"
                            placeholder="Add tag..."
                            value={formData.newTag}
                            onChange={(e) => setFormData(prev => ({ ...prev, newTag: e.target.value }))}
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button
                            type="button"
                            onClick={addTag}
                            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                        >
                            <Plus size={16} />
                        </button>
                    </div>

                    {formData.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                            {formData.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                                >
                                    {tag}
                                    <button
                                        type="button"
                                        onClick={() => removeTag(tag)}
                                        className="hover:bg-blue-200 rounded-full p-0.5"
                                    >
                                        <X size={10} />
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex gap-2 pt-2">
                    <button
                        type="submit"
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                        Add Task
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    )
} 