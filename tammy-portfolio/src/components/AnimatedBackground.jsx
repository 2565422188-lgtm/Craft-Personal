import { useMemo } from 'react'
import { motion } from 'framer-motion'

const BLOBS = [
  /* 暖橙 macaron */
  { size: 550, color: 'rgba(240, 178, 122, 0.06)', x: '5%', y: '10%' },
  /* 天青蓝 macaron */
  { size: 450, color: 'rgba(184, 204, 224, 0.06)', x: '82%', y: '12%' },
  /* 薄荷绿 macaron */
  { size: 400, color: 'rgba(168, 207, 190, 0.05)', x: '50%', y: '5%' },
  /* 柔粉 macaron */
  { size: 500, color: 'rgba(232, 184, 184, 0.04)', x: '70%', y: '72%' },
  /* 鹅黄 macaron */
  { size: 380, color: 'rgba(242, 220, 165, 0.05)', x: '18%', y: '82%' },
  /* 柔和薰衣草 */
  { size: 420, color: 'rgba(212, 196, 232, 0.04)', x: '85%', y: '40%' },
  /* 暖橙 (小) */
  { size: 350, color: 'rgba(240, 178, 122, 0.04)', x: '30%', y: '42%' },
  /* 薄荷绿 (小) */
  { size: 300, color: 'rgba(168, 207, 190, 0.04)', x: '60%', y: '90%' },
]

export default function AnimatedBackground() {
  const offsets = useMemo(() => BLOBS.map(() => ({ x: Math.random() * 50 - 25, y: Math.random() * 50 - 25 })), [])
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
      <div className="absolute inset-0 bg-white" />
      {BLOBS.map((blob, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: blob.size, height: blob.size, backgroundColor: blob.color, filter: 'blur(90px)', left: blob.x, top: blob.y, translateX: '-50%', translateY: '-50%', willChange: 'transform' }}
          animate={{ x: [0, offsets[i].x, -offsets[i].x * 0.5, offsets[i].x * 0.3, 0], y: [0, offsets[i].y * 0.6, -offsets[i].y, offsets[i].y * 0.4, 0], scale: [1, 1.1, 0.95, 1.05, 1], opacity: [1, 0.85, 1, 0.9, 1] }}
          transition={{ duration: 30 + i * 5, repeat: Infinity, ease: 'easeInOut', delay: i * 2 }} />
      ))}
    </div>
  )
}
