import { motion } from 'framer-motion'
import { format } from 'date-fns'

export default function ChatMessage({ message, isOwn }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 mb-4 ${isOwn ? 'flex-row-reverse' : ''}`}
    >
      <div className="flex-shrink-0">
        {message.senderAvatar ? (
          <img src={message.senderAvatar} alt={message.senderName} className="w-8 h-8 rounded-full border border-white/10" />
        ) : (
          <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-medium text-xs border border-primary/30">
            {(message.senderName || 'U')[0].toUpperCase()}
          </div>
        )}
      </div>
      
      <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} max-w-[75%]`}>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-xs font-medium text-text-secondary">
            {isOwn ? 'You' : message.senderName}
          </span>
          <span className="text-[10px] text-text-secondary/50">
            {message.timestamp ? format(message.timestamp.toDate(), 'HH:mm') : ''}
          </span>
        </div>
        <div className={`px-4 py-2 rounded-2xl text-sm ${isOwn ? 'bg-primary text-white rounded-tr-sm' : 'bg-surface border border-white/5 text-white rounded-tl-sm'}`}>
          {message.text}
        </div>
      </div>
    </motion.div>
  )
}
