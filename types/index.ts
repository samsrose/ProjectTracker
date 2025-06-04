export enum TaskStatus {
    TODO = 'TODO',
    IN_PROGRESS = 'IN_PROGRESS',
    IN_REVIEW = 'IN_REVIEW',
    DONE = 'DONE'
}

export enum Priority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
    URGENT = 'URGENT'
}

export interface Task {
    id: string
    title: string
    description?: string
    status: TaskStatus
    priority: Priority
    createdAt: Date
    updatedAt: Date
    dueDate?: Date
    timeEntries: TimeEntry[]
    estimatedHours?: number
    boardId: string
    position: number
    tags: string[]
}

export interface Board {
    id: string
    name: string
    description?: string
    createdAt: Date
    updatedAt: Date
    tasks: Task[]
}

export interface TimeEntry {
    id: string
    taskId: string
    startTime: Date
    endTime?: Date
    duration?: number
    description?: string
    createdAt: Date
    updatedAt: Date
}

export interface CreateTaskInput {
    title: string
    description?: string
    priority?: Priority
    dueDate?: Date
    estimatedHours?: number
    boardId: string
    tags?: string[]
}

export interface UpdateTaskInput {
    title?: string
    description?: string
    status?: TaskStatus
    priority?: Priority
    dueDate?: Date
    estimatedHours?: number
    position?: number
    tags?: string[]
} 