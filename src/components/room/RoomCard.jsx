import { Users, Lock, Unlock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function RoomCard({ room }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-2xl p-6 hover:border-primary/50 transition-colors flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">{room.name}</h3>
          <span className="inline-block px-3 py-1 bg-white/5 text-primary text-xs font-medium rounded-full border border-primary/20">
            {room.subject}
          </span>
        </div>
        <div className="flex items-center text-text-secondary gap-1 text-sm bg-white/5 px-2 py-1 rounded-full">
          <Users className="w-4 h-4" />
          <span>{room.participantCount || 0}</span>
        </div>
      </div>

      <div className="mt-auto pt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          {room.isPrivate ? <Lock className="w-4 h-4 text-red-400" /> : <Unlock className="w-4 h-4 text-green-400" />}
          {room.isPrivate ? 'Private' : 'Public'}
        </div>
        
        <div className="flex items-center gap-3">
          {room.status === 'running' && (
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
            </span>
          )}
          <Link 
            to={`/room/${room.id}`}
            className="bg-primary/20 hover:bg-primary/40 text-primary px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-primary/20 hover:border-primary/50"
          >
            Join Room
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
