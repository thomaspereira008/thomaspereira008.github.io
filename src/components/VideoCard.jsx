import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowsOutSimple, Pause, Play } from '@phosphor-icons/react'

export function VideoCard({ work, index, onExpand }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlay = () => {
    const vid = videoRef.current
    if (!vid) return
    if (vid.paused) {
      vid.play()
      setIsPlaying(true)
    } else {
      vid.pause()
      setIsPlaying(false)
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, transform: 'translateY(32px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="card-hover flex flex-col rounded-2xl bg-[#090F0A] border border-[#1D3322] p-2"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-[#000000]">
        <video
          ref={videoRef}
          src={work.videoSrc}
          poster={work.posterSrc}
          playsInline
          preload="metadata"
          controls={isPlaying}
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
          className="h-full w-full object-cover"
        />

        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Play ${work.title}`}
            className="group absolute inset-0 flex items-center justify-center bg-[#000000]/30 transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]"
          >
            <span className="btn-tactile flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-[#020603]">
              <Play size={22} weight="fill" className="translate-x-0.5" />
            </span>
          </button>
        )}

        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="font-mono-tech rounded-md bg-[#000000]/85 border border-[#1D3322] px-2 py-1 text-xs text-[#D1E7D6]">
            {work.duration}
          </span>
          <button
            type="button"
            onClick={() => {
              if (videoRef.current && !videoRef.current.paused) {
                videoRef.current.pause()
                setIsPlaying(false)
              }
              onExpand(work)
            }}
            aria-label={`Open ${work.title} in theater view`}
            className="pointer-events-auto btn-tactile flex h-8 w-8 items-center justify-center rounded-md bg-[#000000]/85 border border-[#1D3322] text-[#FFFFFF] hover:bg-[#162218] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]"
          >
            <ArrowsOutSimple size={15} weight="bold" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-xs text-[#4ADE80]">{work.client}</span>
            <span className="font-mono-tech text-xs text-[#9CB3A2]">{work.category}</span>
          </div>
          <h3 className="text-lg font-semibold text-[#FFFFFF] text-balance">{work.title}</h3>
          <p className="text-sm text-[#9CB3A2] text-pretty leading-6">{work.summary}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex flex-wrap gap-2">
            {work.tools.map((tool) => (
              <span
                key={tool}
                className="font-mono-tech rounded-md bg-[#101B12] border border-[#1D3322] px-2 py-1 text-xs text-[#D1E7D6]"
              >
                {tool}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={togglePlay}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#162218] border border-[#1D3322] px-3 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#1F3323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]"
          >
            {isPlaying ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}
