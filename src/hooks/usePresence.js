import { useEffect } from 'react'
import { doc, updateDoc, arrayUnion, arrayRemove, increment } from 'firebase/firestore'
import { db } from '../firebase/config'

export function usePresence(roomId, userId) {
  useEffect(() => {
    if (!roomId || !userId) return

    const roomRef = doc(db, 'rooms', roomId)

    const joinRoom = async () => {
      try {
        await updateDoc(roomRef, {
          participants: arrayUnion(userId),
          participantCount: increment(1)
        })
      } catch (error) {
        console.error("Error joining room:", error)
      }
    }

    const leaveRoom = async () => {
      try {
        await updateDoc(roomRef, {
          participants: arrayRemove(userId),
          participantCount: increment(-1)
        })
      } catch (error) {
        console.error("Error leaving room:", error)
      }
    }

    joinRoom()

    return () => {
      leaveRoom()
    }
  }, [roomId, userId])
}
