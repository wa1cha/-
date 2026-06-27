import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { useTaskStore } from '../store'

interface Props {
  selectedDate: Date
  onDateChange: (date: Date) => void
}

export function CalendarView({ selectedDate, onDateChange }: Props) {
  const tasks = useTaskStore((s) => s.tasks)

  const tileContent = ({ date }: { date: Date }) => {
    const key = date.toISOString().slice(0, 10)
    const count = tasks.filter((t) => t.date === key).length
    if (count === 0) return null
    return (
      <span className="text-xs text-blue-600 font-bold block leading-tight">
        {count}
      </span>
    )
  }

  return (
    <Calendar
      onChange={(v) => v instanceof Date && onDateChange(v)}
      value={selectedDate}
      tileContent={tileContent}
      className="rounded-xl border shadow-sm w-full"
    />
  )
}
