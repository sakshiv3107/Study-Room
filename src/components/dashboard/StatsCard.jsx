export default function StatsCard({ title, value, icon: Icon, trend }) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary border border-primary/20">
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={`text-sm font-medium ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div>
        <h4 className="text-text-secondary text-sm font-medium mb-1">{title}</h4>
        <h2 className="text-3xl font-bold text-white">{value}</h2>
      </div>
    </div>
  )
}
