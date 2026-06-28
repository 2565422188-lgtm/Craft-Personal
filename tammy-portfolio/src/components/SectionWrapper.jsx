import { motion } from 'framer-motion'

const variants = {
  up: { hidden: { opacity: 0, y: 40 }, visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }) },
  left: { hidden: { opacity: 0, x: -40 }, visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }) },
  right: { hidden: { opacity: 0, x: 40 }, visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }) },
  fade: { hidden: { opacity: 0 }, visible: (i) => ({ opacity: 1, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }) },
  scale: { hidden: { opacity: 0, scale: 0.95 }, visible: (i) => ({ opacity: 1, scale: 1, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }) },
}

export default function SectionWrapper({ children, className = '', id, variant = 'up' }) {
  const anim = variants[variant] || variants.up
  return (
    <motion.section id={id} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={anim} className={className}>
      {children}
    </motion.section>
  )
}