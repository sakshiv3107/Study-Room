import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuthStore } from '../store/authStore'
import { Clock, Users, BarChart2, User, Play, Square, Pause, Plus, ChevronRight, Edit3, BookOpen } from 'lucide-react'

export default function Home() {
  const { user } = useAuthStore()
  const [rooms, setRooms] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const q = query(collection(db, 'rooms'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const roomsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setRooms(roomsData)
    })
    return () => unsubscribe()
  }, [])

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-surface border-r border-border hidden lg:flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-primary mb-8">FocusFlow</h1>
          
          <nav className="space-y-2">
            <Link to="/" className="flex items-center gap-3 px-4 py-3 bg-accent-green/50 text-accent-green-text rounded-full font-medium transition-colors">
              <Clock className="w-5 h-5" />
              Focus
            </Link>
            <Link to="/" className="flex items-center gap-3 px-4 py-3 text-text-secondary hover:bg-black/5 rounded-full font-medium transition-colors">
              <Users className="w-5 h-5" />
              Rooms
            </Link>
            <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-text-secondary hover:bg-black/5 rounded-full font-medium transition-colors">
              <BarChart2 className="w-5 h-5" />
              Stats
            </Link>
            <Link to="/" className="flex items-center gap-3 px-4 py-3 text-text-secondary hover:bg-black/5 rounded-full font-medium transition-colors">
              <User className="w-5 h-5" />
              Profile
            </Link>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-border flex items-center gap-3">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="Avatar" className="w-10 h-10 rounded-full" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-medium">
              {(user?.displayName || 'U')[0].toUpperCase()}
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-primary">{user?.displayName || 'User'}</p>
            <p className="text-xs text-text-secondary">Pro Member</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-primary mb-2">Welcome back, {user?.displayName?.split(' ')[0] || 'User'}</h2>
            <p className="text-text-secondary">You've reached 85% of your weekly focus goal. Keep the momentum going.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Active Session Card */}
            <div className="lg:col-span-2 dark-card p-8 flex flex-col justify-between min-h-[400px]">
              <div>
                <div className="flex items-center gap-2 text-accent-green mb-4 text-sm font-medium tracking-wide">
                  <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse"></div>
                  ACTIVE SESSION
                </div>
                <h3 className="text-3xl font-bold mb-8">Advanced Algorithms Study</h3>
              </div>
              
              <div className="text-center my-8">
                <div className="text-8xl font-bold font-mono tracking-tighter">42:13</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-colors">
                  <Pause className="w-5 h-5" />
                  PAUSE
                </button>
                <button className="flex items-center justify-center gap-2 py-4 bg-transparent border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
                  <Square className="w-5 h-5" />
                  END SESSION
                </button>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Quick Start */}
              <div className="glass-card p-6 bg-[#f8fafc]">
                <h4 className="flex items-center gap-2 font-bold text-primary text-sm mb-4">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  QUICK START
                </h4>
                <div className="space-y-3">
                  <div className="bg-white border border-border p-4 rounded-xl cursor-pointer hover:border-primary/30 transition-colors">
                    <h5 className="font-semibold text-primary text-sm">Deep Work</h5>
                    <p className="text-xs text-text-secondary mt-1">90 min • No distractions</p>
                  </div>
                  <div className="bg-white border border-border p-4 rounded-xl cursor-pointer hover:border-primary/30 transition-colors">
                    <h5 className="font-semibold text-primary text-sm">Pomodoro</h5>
                    <p className="text-xs text-text-secondary mt-1">25 min • Short break</p>
                  </div>
                </div>
              </div>

              {/* Recent History */}
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-primary text-sm">RECENT HISTORY</h4>
                  <ChevronRight className="w-4 h-4 text-text-secondary" />
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-accent-green/50 text-accent-green-text flex items-center justify-center">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                    </div>
                    <div>
                      <h5 className="font-semibold text-primary text-sm">Compiler Design</h5>
                      <p className="text-xs text-text-secondary">2h 15m • Yesterday</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-accent-orange text-orange-700 flex items-center justify-center">
                      <Edit3 className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-primary text-sm">UI Sketching</h5>
                      <p className="text-xs text-text-secondary">45m • Yesterday</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-accent-blue text-blue-700 flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-primary text-sm">Thesis Research</h5>
                      <p className="text-xs text-text-secondary">3h 05m • 2 days ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rooms Section */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-1">Your Study Rooms</h3>
              <p className="text-text-secondary">Collaborative spaces for focused co-working.</p>
            </div>
            <button 
              onClick={() => {}} 
              className="bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded-full font-medium transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Create Room
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.slice(0, 3).map(room => (
              <div key={room.id} className="glass-card overflow-hidden flex flex-col group cursor-pointer" onClick={() => navigate(`/room/${room.id}`)}>
                <div className="h-40 bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10"></div>
                  {/* Placeholder for room image, normally would be an img tag */}
                  <div className="w-full h-full object-cover bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center"></div>
                  <div className="absolute top-3 right-3 z-20">
                    <span className="px-3 py-1 bg-surface-dark/60 backdrop-blur-md text-white text-xs font-medium rounded-full">
                      Active
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="font-bold text-primary mb-2 line-clamp-1">{room.name}</h4>
                  <div className="flex items-center gap-4 text-xs text-text-secondary mb-4">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3"/> {room.participantCount || 0} Friends</span>
                    <span className="flex items-center gap-1">{room.isPrivate ? 'Private' : 'Public'}</span>
                  </div>
                  <button className="mt-auto w-full py-2 bg-gray-100 hover:bg-gray-200 text-primary font-medium rounded-lg transition-colors text-sm">
                    Join Room
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  )
}