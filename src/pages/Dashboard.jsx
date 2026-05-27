import { useState, useEffect } from 'react'
import { doc, getDoc, collection, query, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuthStore } from '../store/authStore'
import RoomHeader from '../components/room/RoomHeader'
import { Clock, Zap, Lightbulb } from 'lucide-react'

export default function Dashboard() {
  const { user } = useAuthStore()
  const [userData, setUserData] = useState(null)
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return
      
      try {
        const userRef = doc(db, 'users', user.uid)
        const userSnap = await getDoc(userRef)
        if (userSnap.exists()) {
          setUserData(userSnap.data())
        }

        const logsRef = collection(db, `userSessions/${user.uid}/logs`)
        const q = query(logsRef)
        const logsSnap = await getDocs(q)
        
        const logsData = logsSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        setLogs(logsData)
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchData()
  }, [user])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-primary">Loading dashboard...</div>
  }

  const totalHours = Math.floor((userData?.totalStudyMinutes || 0) / 60)
  const totalMins = (userData?.totalStudyMinutes || 0) % 60
  const streak = userData?.streak || 0

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <RoomHeader />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumbs & Title */}
          <div className="mb-8">
            <p className="text-xs font-semibold text-text-secondary tracking-wide uppercase mb-2">
              Dashboard <span className="mx-2">&rsaquo;</span> Activity & Analytics
            </p>
            <h1 className="text-3xl font-bold text-primary">Activity & Analytics</h1>
          </div>

          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="glass-card p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-12">
                <div className="w-10 h-10 rounded-xl bg-accent-blue/50 text-blue-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium text-text-secondary flex items-center gap-1">
                  <svg className="w-4 h-4 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 15l7-7 7 7"/></svg>
                  +12% this week
                </div>
              </div>
              <div>
                <p className="text-sm text-text-secondary font-medium mb-1">Total Focus Time</p>
                <h2 className="text-5xl font-bold text-primary tracking-tight">{totalHours}h {totalMins}m</h2>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-12">
                <div className="w-10 h-10 rounded-xl bg-accent-green/50 text-accent-green-text flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium text-text-secondary">
                  Personal Record: 12 days
                </div>
              </div>
              <div>
                <p className="text-sm text-text-secondary font-medium mb-1">Consistency Streak</p>
                <h2 className="text-5xl font-bold text-primary tracking-tight">{streak} days</h2>
              </div>
            </div>
          </div>

          {/* Weekly Progress */}
          <div className="glass-card p-6 mb-12 min-h-[400px] flex flex-col">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold text-primary mb-1">Weekly Progress</h3>
                <p className="text-sm text-text-secondary">Your average focus time is up by 1.2 hours per day.</p>
              </div>
              <div className="flex bg-gray-100 rounded-lg p-1 border border-border">
                <button className="px-4 py-1.5 text-sm font-semibold rounded-md bg-white shadow-sm text-primary">Daily</button>
                <button className="px-4 py-1.5 text-sm font-semibold rounded-md text-text-secondary hover:text-primary">Weekly</button>
              </div>
            </div>
            {/* Chart placeholder matching screenshot */}
            <div className="flex-1 flex items-end justify-between px-12 pb-6 border-b border-border/50 relative">
              <div className="absolute inset-0 flex flex-col justify-between pt-12 pb-6 opacity-30 pointer-events-none">
                <div className="border-t border-dashed border-border w-full"></div>
                <div className="border-t border-dashed border-border w-full"></div>
                <div className="border-t border-dashed border-border w-full"></div>
              </div>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                <div key={day} className="flex flex-col items-center gap-4 z-10 w-12">
                  {/* Fake bars */}
                  <div className="w-full bg-primary/5 rounded-t-sm" style={{ height: `${Math.random() * 150 + 50}px` }}>
                    <div className="w-full bg-primary rounded-t-sm transition-all" style={{ height: `${Math.random() * 80}%` }}></div>
                  </div>
                  <span className={`text-xs font-semibold ${day === 'Thu' ? 'text-primary' : 'text-text-secondary'}`}>{day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Session History */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-primary">Session History</h3>
                <button className="text-sm font-semibold text-text-secondary hover:text-primary">View all</button>
              </div>
              <div className="space-y-4">
                <div className="glass-card p-4 flex items-center justify-between hover:border-primary/20 cursor-pointer transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-green/30 text-accent-green-text flex items-center justify-center">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-sm">Deep Work: Research Paper</h4>
                      <p className="text-xs text-text-secondary">Today • 2:30 PM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary text-sm mb-1">90m</p>
                    <span className="px-2 py-0.5 bg-accent-green text-accent-green-text text-[10px] font-bold rounded-full uppercase tracking-wider">Completed</span>
                  </div>
                </div>

                <div className="glass-card p-4 flex items-center justify-between hover:border-primary/20 cursor-pointer transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-blue/30 text-blue-700 flex items-center justify-center">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-sm">UI Component Design</h4>
                      <p className="text-xs text-text-secondary">Today • 10:15 AM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary text-sm mb-1">120m</p>
                    <span className="px-2 py-0.5 bg-accent-green text-accent-green-text text-[10px] font-bold rounded-full uppercase tracking-wider">Completed</span>
                  </div>
                </div>

                <div className="glass-card p-4 flex items-center justify-between hover:border-primary/20 cursor-pointer transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-orange text-orange-700 flex items-center justify-center">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4v16m8-8H4"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-sm">Project Planning</h4>
                      <p className="text-xs text-text-secondary">Yesterday • 4:45 PM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary text-sm mb-1">45m</p>
                    <span className="px-2 py-0.5 bg-gray-200 text-gray-600 text-[10px] font-bold rounded-full uppercase tracking-wider">Short Session</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Room Insights */}
            <div>
              <h3 className="text-xl font-bold text-primary mb-6">Room Insights</h3>
              <div className="space-y-4">
                <div className="glass-card p-6 relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 text-gray-100 opacity-50">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l8 8h-3v8h-10v-8h-3l8-8z"/></svg>
                  </div>
                  <p className="text-xs font-bold text-text-secondary tracking-widest uppercase mb-4">Most Productive Room</p>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-primary">Zen Forest</h4>
                      <p className="text-sm font-medium text-accent-green-text">82% Focus Efficiency</p>
                    </div>
                  </div>
                  <div className="mt-4 h-1 w-full bg-gray-200 rounded-full overflow-hidden relative z-10">
                    <div className="h-full bg-accent-green-text w-[82%]"></div>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <p className="text-xs font-bold text-text-secondary tracking-widest uppercase mb-4">Avg. Session Duration</p>
                  <div className="flex items-end gap-3 mb-2">
                    <h4 className="font-bold text-5xl text-primary tracking-tight">54m</h4>
                    <div className="flex flex-col text-sm font-semibold text-green-500 mb-1">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 15l7-7 7 7"/></svg>
                      +8m
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary">Optimal focus found in the morning hours.</p>
                </div>

                <div className="dark-card p-6">
                  <p className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-3">
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    Pro Tip
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Users who study in the 'Library' room report 15% fewer distractions between 9 AM and 11 AM.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}