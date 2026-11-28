import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X } from '@phosphor-icons/react'

export function VideoModal({ work, onClose }) {
  useEffect(() => {
    if (!work) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [work, onClose])

  if (!work) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/85 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, transform: 'scale(0.96)' }}
        animate={{ opacity: 1, transform: 'scale(1)' }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-md flex-col gap-4 rounded-2xl bg-[#181818] border border-[#272727] p-3"
      >
        <div className="flex items-center justify-between px-2 pt-1">
          <div>
            <p className="font-mono-tech text-xs text-[#9B9B9B]">{work.client}</p>
            <h3 className="text-base font-semibold text-[#FFFFFF]">{work.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="btn-tactile flex h-8 w-8 items-center justify-center rounded-lg bg-[#272727] text-[#FFFFFF] hover:bg-[#313131] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <div className="aspect-[9/16] max-h-[75vh] w-full overflow-hidden rounded-lg bg-[#000000]">
          <video
            src={work.videoSrc}
            poster={work.posterSrc}
            controls
            autoPlay
            playsInline
            className="h-full w-full object-contain"
          />
        </div>
      </motion.div>
    </div>
  )
}
