import { useParams } from 'react-router-dom'
import { useRoom } from '../hooks/useRoom'
import { useTimer } from '../hooks/useTimer'
import { usePresence } from '../hooks/usePresence'
import { useAuthStore } from '../store/authStore'
import RoomHeader from '../components/room/RoomHeader'
import ParticipantList from '../components/room/ParticipantList'
import ChatPanel from '../components/chat/ChatPanel'
import StudyTimer from '../components/timer/StudyTimer'
import { useEffect } from 'react'
import toast from 'react-hot-toast'

export default function Room() {
  const { roomId } = useParams()
  const { user } = useAuthStore()
  const { room, loading, error } = useRoom(roomId)
  
  usePresence(roomId, user?.uid)

  const isOwner = room?.ownerId === user?.uid
  const { timeLeft, timerStatus, startTimer, pauseTimer, stopTimer } = useTimer(roomId, isOwner, room)

  useEffect(() => {
    if (room && room.timerStatus === 'idle' && timerStatus === 'running') {
      toast('Session ended! Time for a break.', {
        icon: '☕',
        duration: 5000
      })
    }
  }, [room?.timerStatus])

  if (loading) {
    return <div className="h-screen flex items-center justify-center bg-background text-primary">Loading room...</div>
  }

  if (error || !room) {
    return <div className="h-screen flex items-center justify-center bg-background text-red-500">Error: {error || 'Room not found'}</div>
  }

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden font-sans">
      <RoomHeader />
      
      <div className="flex-1 flex overflow-hidden">
        <ParticipantList participantsIds={room.participants || []} room={room} />
        
        <StudyTimer 
          timeLeft={timeLeft}
          timerStatus={timerStatus}
          startTimer={startTimer}
          pauseTimer={pauseTimer}
          stopTimer={stopTimer}
          isOwner={isOwner}
        />

        <ChatPanel roomId={roomId} user={user} />
      </div>
    </div>
  )
}