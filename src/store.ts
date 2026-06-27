import { create } from 'zustand'
import type { Task } from './types'

interface TaskState {
  tasks: Task[]
  addTask: (task: Task) => void
  updateTask: (id: string, data: Partial<Task>) => void
  deleteTask: (id: string) => void
  getTasksByDate: (date: string) => Task[]
}

const loadTasks = (): Task[] => {
  const raw = localStorage.getItem('tasks')
  return raw ? JSON.parse(raw) : []
}

const saveTasks = (tasks: Task[]) => {
  localStorage.setItem('tasks', JSON.stringify(tasks))
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: loadTasks(),

  addTask: (task) =>
    set((state) => {
      const tasks = [...state.tasks, task]
      saveTasks(tasks)
      return { tasks }
    }),

  updateTask: (id, data) =>
    set((state) => {
      const tasks = state.tasks.map((t) =>
        t.id === id ? { ...t, ...data } : t
      )
      saveTasks(tasks)
      return { tasks }
    }),

  deleteTask: (id) =>
    set((state) => {
      const tasks = state.tasks.filter((t) => t.id !== id)
      saveTasks(tasks)
      return { tasks }
    }),

  getTasksByDate: (date) => get().tasks.filter((t) => t.date === date),
}))
