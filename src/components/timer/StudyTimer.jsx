import { Volume2, SkipForward } from 'lucide-react'

export default function StudyTimer({ timeLeft, timerStatus, startTimer, pauseTimer, stopTimer, isOwner }) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  // Calculate progress for circular indicator
  const totalSeconds = 25 * 60
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-surface">
      <div className="text-center mb-12">
        <p className="text-sm font-bold tracking-[0.2em] text-accent-green-text mb-2 uppercase">Current Session</p>
        <h2 className="text-xl text-primary font-medium">Deep Focus Phase</h2>
      </div>

      <div className="relative w-80 h-80 flex items-center justify-center mb-16">
        {/* Background Circle */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle 
            cx="50%" cy="50%" r="48%" 
            className="stroke-[#47604d]" strokeWidth="6" fill="transparent"
          />
          {/* Progress Circle (simulating the green border in the screenshot) */}
        </svg>

        <div className="text-center z-10">
          <div className="text-[5.5rem] leading-none font-bold text-primary tracking-tighter">
            {formatTime(timeLeft)}
          </div>
          <div className="mt-2 text-text-secondary text-sm">
            remaining
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6 mb-16">
        <button className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-primary hover:bg-gray-50 transition-colors">
          <Volume2 className="w-5 h-5" />
        </button>
        
        {isOwner ? (
          timerStatus === 'running' ? (
            <button 
              onClick={pauseTimer}
              className="px-8 py-3.5 rounded-full dark-card font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Pause Session
            </button>
          ) : (
            <button 
              onClick={() => startTimer(25 * 60)}
              className="px-8 py-3.5 rounded-full dark-card font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Start Session
            </button>
          )
        ) : (
          <div className="px-8 py-3.5 rounded-full bg-gray-100 text-text-secondary font-semibold text-sm">
            Only owner can control
          </div>
        )}
        
        <button 
          onClick={stopTimer}
          className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-primary hover:bg-gray-50 transition-colors"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-4 text-xs font-medium text-text-secondary/50 tracking-wider">
        <div className="w-1 h-1 rounded-full bg-text-secondary/50"></div>
        DISTRACTION FREE MODE ACTIVE
        <div className="w-1 h-1 rounded-full bg-text-secondary/50"></div>
      </div>
    </div>
  )
}
