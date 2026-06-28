import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import PhotoModal from './PhotoModal'
import Decorations from './Decorations'
import { hobbyImageUrls, hobbyLabels, imageSpans } from '../data/hobbyImages'

export default function Hobbies() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const images = useMemo(() => hobbyImageUrls, [])
  return (
    <section id="hobbies" className="relative py-24 md:py-32 bg-white">
      <Decorations section="hobbies" />
      <SectionWrapper className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">兴趣爱好</h2>
          <div className="accent-line mx-auto" />
          <p className="section-subtitle">Hobbies and Sports</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {images.map((src, i) => {
            const span = imageSpans[i] || { col: 1, row: 1 }
            return (
              <motion.button key={i} onClick={() => { setGalleryIndex(i); setGalleryOpen(true) }}
                className={'relative overflow-hidden rounded-xl bg-white group cursor-pointer ' + (span.col === 2 ? 'md:col-span-2' : 'md:col-span-1') + ' ' + (span.row === 2 ? 'md:row-span-2' : 'md:row-span-1')}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.03, duration: 0.4 }} whileHover={{ y: -2 }}>
                <div className="aspect-[4/3] md:aspect-auto md:pb-[75%]">
                  <img src={src} alt={'hobby ' + (i + 1)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              </motion.button>
            )
          })}
        </div>
        <motion.div className="flex flex-wrap items-center justify-center gap-4 md:gap-5 mt-12"
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.5 }}>
          {hobbyLabels.map((hobby) => (
            <span key={hobby.name} className="inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-full bg-white text-base text-primary/70 shadow-[0_1px_6px_rgba(0,0,0,0.05)] transition-all duration-200 hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:-translate-y-0.5">
              <span className="text-lg md:text-xl">{hobby.emoji}</span>
              {hobby.name}
            </span>
          ))}
        </motion.div>
      </SectionWrapper>
      <PhotoModal images={images} open={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </section>
  )
}
