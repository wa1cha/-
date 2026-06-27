import { useState, useEffect } from 'react'

interface Props {
  target: string
}

export function Countdown({ target }: Props) {
  const calc = () => {
    const diff = new Date(target).getTime() - Date.now()
    if (diff <= 0) return { text: '已截止', expired: true }
    const d = Math.floor(diff / 86400000)
    const h = Math.floor((diff % 86400000) / 3600000)
    const m = Math.floor((diff % 3600000) / 60000)
    const s = Math.floor((diff % 60000) / 1000)
    return { text: `${d}天 ${h}时 ${m}分 ${s}秒`, expired: false }
  }

  const [display, setDisplay] = useState(calc)

  useEffect(() => {
    const id = setInterval(() => setDisplay(calc()), 1000)
    return () => clearInterval(id)
  }, [target])

  return (
    <p
      className={`text-xs mt-1 font-mono ${
        display.expired ? 'text-red-500' : 'text-orange-500'
      }`}
    >
      倒计时: {display.text}
    </p>
  )
}
