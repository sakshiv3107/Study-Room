import { useState, useEffect } from 'react'
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

export function useChat(roomId, user) {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (!roomId) return

    const q = query(
      collection(db, `rooms/${roomId}/messages`),
      orderBy('timestamp', 'asc')
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setMessages(msgs)
    })

    return () => unsubscribe()
  }, [roomId])

  const sendMessage = async (text) => {
    if (!text.trim() || !user) return

    try {
      await addDoc(collection(db, `rooms/${roomId}/messages`), {
        senderId: user.uid,
        senderName: user.displayName || 'User',
        senderAvatar: user.photoURL || '',
        text,
        timestamp: serverTimestamp()
      })
    } catch (error) {
      console.error("Error sending message:", error)
    }
  }

  return { messages, sendMessage }
}
