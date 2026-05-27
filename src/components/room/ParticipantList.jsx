import { useState, useEffect } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { Lock } from 'lucide-react'

export default function ParticipantList({ participantsIds, room }) {
  const [participants, setParticipants] = useState([])

  useEffect(() => {
    const fetchParticipants = async () => {
      if (!participantsIds || participantsIds.length === 0) {
        setParticipants([])
        return
      }
      
      const usersData = []
      for (const id of participantsIds) {
        const userRef = doc(db, 'users', id)
        const snap = await getDoc(userRef)
        if (snap.exists()) {
          usersData.push({ id, ...snap.data() })
        }
      }
      setParticipants(usersData)
    }
    
    fetchParticipants()
  }, [participantsIds])

  // Mock roles for the UI since it's not in DB
  const mockRoles = ['Deep Work', 'Reading', 'Coding']

  return (
    <aside className="w-64 bg-background border-r border-border h-full flex flex-col hidden lg:flex shrink-0">
      <div className="p-6 flex items-center justify-between">
        <h3 className="font-bold text-primary">Participants</h3>
        <span className="px-2 py-1 bg-accent-green text-accent-green-text text-[10px] font-bold rounded-full tracking-wide">
          {participants.length} LIVE
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {participants.map((p, i) => (
          <div key={p.id} className="flex items-center gap-3">
            <div className="relative">
              {p.avatarUrl ? (
                <img src={p.avatarUrl} alt={p.displayName} className="w-10 h-10 rounded-full" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-200 text-primary flex items-center justify-center font-medium">
                  {(p.displayName || p.email || 'U')[0].toUpperCase()}
                </div>
              )}
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></span>
            </div>
            <div>
              <p className="text-sm font-semibold text-primary leading-tight">{p.displayName}</p>
              <p className="text-xs text-text-secondary">{mockRoles[i % mockRoles.length]}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 m-4 dark-card rounded-xl">
        <p className="text-xs text-gray-400 mb-1">Current Room</p>
        <p className="text-sm font-semibold mb-1">{room?.name || 'Deep Work Den'}</p>
        <p className="text-xs text-gray-400 flex items-center gap-1">
          {room?.isPrivate ? <><Lock className="w-3 h-3" /> Private Session</> : 'Public Session'}
        </p>
      </div>
    </aside>
  )
}
