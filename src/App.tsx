import { useState, useMemo } from 'react'
import { CalendarView } from './components/CalendarView'
import { TaskList } from './components/TaskList'
import { useTaskStore } from './store'

function generateId() {
  return crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const { tasks, addTask, updateTask, deleteTask, getTasksByDate } = useTaskStore()

  const dateKey = useMemo(
    () => selectedDate.toISOString().slice(0, 10),
    [selectedDate]
  )

  const dayTasks = useMemo(
    () => getTasksByDate(dateKey),
    [dateKey, getTasksByDate, tasks]
  )

  const handleAdd = (data: { id?: string; date: string; title: string; description: string; reminderTime?: string; countdownTarget?: string }) => {
    if (data.id) {
      updateTask(data.id, data)
    } else {
      addTask({ ...data, id: generateId() })
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl font-bold text-center mb-6">📅 任务日历</h1>
      <div className="grid gap-6 md:grid-cols-[380px_1fr]">
        <CalendarView
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />
        <TaskList
          tasks={dayTasks}
          date={dateKey}
          onAdd={handleAdd}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  )
}
