import { useState, useRef, useEffect } from 'react'
import { useChat } from '../../hooks/useChat'
import { Send } from 'lucide-react'
import { format } from 'date-fns'

export default function ChatPanel({ roomId, user }) {
  const { messages, sendMessage } = useChat(roomId, user)
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputText.trim()) return
    sendMessage(inputText)
    setInputText('')
  }

  return (
    <aside className="w-80 bg-surface border-l border-border h-full flex flex-col hidden lg:flex shrink-0">
      <div className="p-6 border-b border-border">
        <h3 className="font-bold text-primary">Room Chat</h3>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-background/50">
        {messages.map(msg => {
          const isOwn = msg.senderId === user.uid
          return (
            <div key={msg.id} className="flex flex-col">
              <div className="flex items-baseline justify-between mb-1.5">
                <span className={`text-sm font-semibold ${isOwn ? 'text-accent-green-text' : 'text-primary'}`}>
                  {isOwn ? 'You' : msg.senderName}
                </span>
                <span className="text-[10px] text-text-secondary">
                  {msg.timestamp ? format(msg.timestamp.toDate(), 'h:mm a') : ''}
                </span>
              </div>
              <div className={`p-3.5 rounded-xl text-sm ${isOwn ? 'bg-accent-green/60 text-primary rounded-tr-sm' : 'bg-[#f1f5f9] text-primary rounded-tl-sm'}`}>
                {msg.text}
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-surface border-t border-border">
        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Message room..."
            className="w-full bg-surface border border-border rounded-full pl-4 pr-10 py-2.5 text-sm text-primary focus:outline-none focus:border-primary/50 transition-colors"
          />
          <button 
            type="submit"
            disabled={!inputText.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary-light disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </aside>
  )
}
