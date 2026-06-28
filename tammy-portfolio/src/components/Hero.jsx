import { motion } from 'framer-motion'
import Decorations from './Decorations'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      <Decorations section="hero" />
      <div className="absolute inset-0 z-0" style={{ background: 'radial-gradient(ellipse 650px 450px at 15% 25%, rgba(240,178,122,0.08) 0%, transparent 60%),radial-gradient(ellipse 550px 500px at 75% 50%, rgba(184,204,224,0.06) 0%, transparent 60%),radial-gradient(ellipse 400px 400px at 50% 80%, rgba(168,207,190,0.05) 0%, transparent 60%),radial-gradient(ellipse 300px 300px at 85% 20%, rgba(232,184,184,0.04) 0%, transparent 60%)' }} />
      <div className="relative z-10 section-container text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          <span className="inline-block text-xs tracking-[0.2em] uppercase mc-text mb-6">Product Management Intern</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-primary mb-3">吴欣鸿</h1>
          <p className="text-xl md:text-2xl font-light text-muted tracking-wide mb-2">Tammy</p>
          <p className="max-w-xl mx-auto text-base text-muted font-light mt-6 mb-10 leading-relaxed">武汉传媒学院 · 软件工程大三 · 前 5% · 热爱产品设计、数据驱动与用户体验</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a href="#profile" onClick={(e) => { e.preventDefault(); document.querySelector('#profile')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-solid">了解更多</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-outline">查看项目</a>
          </div>
        </motion.div>
      </div>
      <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
        <svg width="20" height="30" viewBox="0 0 20 30" fill="none" className="text-muted/40"><path d="M10 3V27M10 27L3 20M10 27L17 20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </motion.div>
    </section>
  )
}
