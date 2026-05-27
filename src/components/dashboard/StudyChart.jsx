import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format, subDays } from 'date-fns'

export default function StudyChart({ logs }) {
  // Last 7 days
  const data = Array.from({ length: 7 }).map((_, i) => {
    const d = subDays(new Date(), 6 - i)
    const dateStr = format(d, 'yyyy-MM-dd')
    const displayStr = format(d, 'EEE') // Mon, Tue...
    
    // Sum minutes for this day
    const dayLogs = logs.filter(l => l.date === dateStr)
    const totalMins = dayLogs.reduce((acc, curr) => acc + curr.durationMinutes, 0)
    
    return {
      name: displayStr,
      minutes: totalMins
    }
  })

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-white/10 p-3 rounded-xl shadow-xl">
          <p className="text-white font-medium mb-1">{label}</p>
          <p className="text-primary">{payload[0].value} minutes</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="glass-card rounded-2xl p-6 h-80">
      <h3 className="text-lg font-bold text-white mb-6">Study Time (Last 7 Days)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#a0a0b0" 
            tick={{ fill: '#a0a0b0', fontSize: 12 }} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#a0a0b0" 
            tick={{ fill: '#a0a0b0', fontSize: 12 }} 
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => `${val}m`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff05' }} />
          <Bar dataKey="minutes" fill="#6c63ff" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
