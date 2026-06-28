/*
 * PhotoModal — 图片画廊弹窗
 * 点击头像/图片触发，展示多张照片，遮罩背景，点击外部/关闭按钮退出
 * 适用场景：头像画廊、项目截图展示、作品集浏览
 *
 * 使用方式：
 *   const [show, setShow] = useState(false)
 *   <PhotoModal images={[...]} open={show} onClose={() => setShow(false)} />
 */
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PhotoModal({ images = [], open, onClose }) {
  const [index, setIndex] = useState(0)

  // ESC 键关闭
  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length)
    },
    [onClose, images.length]
  )

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, handleKey])

  if (!images.length) return null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* 关闭按钮 */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center
                       text-muted hover:text-primary transition-colors z-10"
            aria-label="关闭"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4L14 14M14 4L4 14" strokeLinecap="round" />
            </svg>
          </button>

          {/* 主图 */}
          <motion.div
            className="max-w-3xl w-full mx-6"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[index]}
              alt={`photo ${index + 1}`}
              className="w-full h-auto max-h-[75vh] object-contain rounded-xl shadow-xl"
            />

            {/* 底部指示器 */}
            <div className="flex items-center justify-center gap-4 mt-4">
              <button
                onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
                className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center text-muted hover:text-primary transition-colors"
                aria-label="上一张"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 3L5 7L9 11" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <span className="text-sm text-white/80 bg-black/30 px-3 py-1 rounded-full">
                {index + 1} / {images.length}
              </span>

              <button
                onClick={() => setIndex((i) => (i + 1) % images.length)}
                className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center text-muted hover:text-primary transition-colors"
                aria-label="下一张"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 3L9 7L5 11" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
