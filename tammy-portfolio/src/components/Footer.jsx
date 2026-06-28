import { motion } from 'framer-motion'
import Decorations from './Decorations'

const contacts = [
  { label: '电话', value: '15172633813', href: 'tel:15172633813' },
  { label: '邮箱', value: 'tammy0720@foxmail.com', href: 'mailto:tammy0720@foxmail.com' },
  { label: '地址', value: '湖北省武汉市江岸区御江苑', href: null },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-10 overflow-hidden bg-white"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, color-mix(in srgb, var(--mc-1,#f0b27a) 6%, #fefefe) 50%, color-mix(in srgb, var(--mc-2,#a8cfbe) 5%, #fefefe) 100%)' }}>
      <Decorations section="footer" />
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl" style={{ backgroundColor: 'color-mix(in srgb, var(--mc-1,#f0b27a) 8%, transparent)' }} />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl" style={{ backgroundColor: 'color-mix(in srgb, var(--mc-2,#a8cfbe) 8%, transparent)' }} />
      <div className="relative z-10 section-container text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <h2 className="section-title text-4xl md:text-5xl mb-3">保持联系</h2>
          <div className="accent-line mx-auto" />
          <p className="text-sm text-muted mb-12">Get in Touch</p>
          <div className="flex flex-col items-center gap-5 mb-16">
            {contacts.map((c) => c.href ? (
              <a key={c.label} href={c.href} className="text-base text-primary/70 hover:mc-text transition-colors duration-200">{c.label}：{c.value}</a>
            ) : (
              <span key={c.label} className="text-base text-primary/70">{c.label}：{c.value}</span>
            ))}
          </div>
          <div className="w-16 h-[1px] bg-gray-200 mx-auto mb-8" />
          <p className="text-xs text-muted/60 tracking-wide">&copy; {new Date().getFullYear()} 吴欣鸿 Tammy · 产品经理实习生 · All rights reserved</p>
        </motion.div>
      </div>
    </footer>
  )
}
