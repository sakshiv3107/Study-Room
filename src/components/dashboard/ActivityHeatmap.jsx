import { format, subDays, startOfDay } from 'date-fns'

export default function ActivityHeatmap({ logs }) {
  // Generate last 12 weeks (84 days)
  const today = startOfDay(new Date())
  const days = Array.from({ length: 84 }).map((_, i) => {
    const date = subDays(today, 83 - i)
    return date
  })

  // Map logs to dates
  const studyMap = {}
  logs.forEach(log => {
    // Assuming log.date is a string 'YYYY-MM-DD'
    studyMap[log.date] = (studyMap[log.date] || 0) + log.durationMinutes
  })

  const getColor = (minutes) => {
    if (!minutes) return 'bg-[#1a1a2e]' // empty
    if (minutes < 30) return 'bg-[#4c3f8a]' // light
    if (minutes < 120) return 'bg-[#6c63ff]' // medium
    return 'bg-[#00d9ff]' // high
  }

  // Group by weeks for columns
  const weeks = []
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }

  return (
    <div className="glass-card rounded-2xl p-6 overflow-x-auto">
      <h3 className="text-lg font-bold text-white mb-6">Activity Heatmap</h3>
      
      <div className="flex gap-2 min-w-max">
        {weeks.map((week, wIndex) => (
          <div key={wIndex} className="flex flex-col gap-2">
            {week.map((date, dIndex) => {
              const dateStr = format(date, 'yyyy-MM-dd')
              const mins = studyMap[dateStr] || 0
              return (
                <div 
                  key={dateStr}
                  className={`w-4 h-4 rounded-sm ${getColor(mins)} border border-white/5`}
                  title={`${dateStr}: ${mins} mins`}
                />
              )
            })}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-text-secondary justify-end">
        <span>Less</span>
        <div className="w-3 h-3 rounded-sm bg-[#1a1a2e] border border-white/5"></div>
        <div className="w-3 h-3 rounded-sm bg-[#4c3f8a]"></div>
        <div className="w-3 h-3 rounded-sm bg-[#6c63ff]"></div>
        <div className="w-3 h-3 rounded-sm bg-[#00d9ff]"></div>
        <span>More</span>
      </div>
    </div>
  )
}
