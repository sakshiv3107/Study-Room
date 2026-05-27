import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

export default function RoomHeader() {
  const { user } = useAuthStore()
  
  return (
    <header className="h-16 bg-background border-b border-border px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <button className="p-2 -ml-2 text-primary hover:bg-black/5 rounded-lg transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <Link to="/" className="text-xl font-bold text-primary">FocusFlow</Link>
      </div>
      
      <nav className="hidden md:flex items-center gap-8">
        <Link to="/" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">Focus</Link>
        <div className="relative">
          <Link to="/" className="text-sm font-medium text-primary pb-1">Rooms</Link>
          <div className="absolute -bottom-[22px] left-0 right-0 h-[2px] bg-primary"></div>
        </div>
        <Link to="/dashboard" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">Stats</Link>
      </nav>

      <div className="flex items-center">
        {user?.photoURL ? (
          <img src={user.photoURL} alt="Avatar" className="w-8 h-8 rounded-full" />
        ) : (
          <div className="w-8 h-8 rounded-full bg-primary-light text-white flex items-center justify-center font-medium text-sm">
            {(user?.displayName || 'U')[0].toUpperCase()}
          </div>
        )}
      </div>
    </header>
  )
}
