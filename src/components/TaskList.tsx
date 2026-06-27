import { useState, useEffect } from 'react'
import type { Task } from '../types'
import { TaskForm } from './TaskForm'
import { Countdown } from './Countdown'

interface Props {
  tasks: Task[]
  date: string
  onAdd: (task: Omit<Task, 'id'> & { id?: string }) => void
  onUpdate: (id: string, data: Partial<Task>) => void
  onDelete: (id: string) => void
}

export function TaskList({ tasks, date, onAdd, onUpdate, onDelete }: Props) {
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Task | null>(null)

  useEffect(() => {
    setShowForm(false)
    setEditing(null)
  }, [date])

  const requestReminder = (task: Task) => {
    if (!task.reminderTime || Notification.permission === 'denied') return
    if (Notification.permission === 'default') {
      Notification.requestPermission()
      return
    }
    const diff = new Date(task.reminderTime).getTime() - Date.now()
    if (diff > 0) {
      setTimeout(() => {
        new Notification('任务提醒', {
          body: task.title,
        })
      }, diff)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">
          {date} 的任务
        </h2>
        <button
          onClick={() => setShowForm(true)}
          className="px-3 py-1 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
        >
          + 添加
        </button>
      </div>

      {showForm && (
        <div className="mb-4 p-4 border rounded-xl bg-gray-50">
          <TaskForm
            date={date}
            onSubmit={(task) => {
              onAdd(task)
              setShowForm(false)
            }}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {tasks.length === 0 && !showForm && (
        <p className="text-gray-400 text-sm text-center py-8">暂无任务</p>
      )}

      <div className="space-y-2">
        {tasks.map((task) => (
          <div key={task.id} className="border rounded-xl p-3">
            {editing?.id === task.id ? (
              <TaskForm
                date={date}
                editTask={editing}
                onSubmit={(data) => {
                  onUpdate(task.id, data)
                  setEditing(null)
                }}
                onCancel={() => setEditing(null)}
              />
            ) : (
              <>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium">{task.title}</h3>
                    {task.description && (
                      <p className="text-sm text-gray-500 mt-0.5">
                        {task.description}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1 ml-2">
                    <button
                      onClick={() => {
                        setEditing(task)
                        requestReminder(task)
                      }}
                      className="text-xs px-2 py-1 rounded border hover:bg-gray-50 cursor-pointer"
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => onDelete(task.id)}
                      className="text-xs px-2 py-1 rounded border text-red-500 hover:bg-red-50 cursor-pointer"
                    >
                      删除
                    </button>
                  </div>
                </div>
                {task.reminderTime && (
                  <p className="text-xs text-gray-400 mt-1">
                    提醒: {new Date(task.reminderTime).toLocaleString()}
                  </p>
                )}
                {task.countdownTarget && (
                  <Countdown target={task.countdownTarget} />
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
