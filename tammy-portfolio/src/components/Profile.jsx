/*
 * Profile — 个人介绍模块
 * 左右分栏：头像（5:7 证件照比例，可点击展开画廊）+ 自我简介 + 核心数据卡片 + 联系方式
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import PhotoModal from './PhotoModal'
import Decorations from './Decorations'

const stats = [
  { label: 'GPA', value: '3.5/4.3' },
  { label: '专业排名', value: '前 5%' },
  { label: '竞赛奖项', value: '10+' },
  { label: '到岗时间', value: '一周内' },
]

const avatarGallery = ['/profile/first.jpg']

export default function Profile() {
  const [galleryOpen, setGalleryOpen] = useState(false)

  return (
    <section id="profile" className="relative py-24 md:py-32 bg-white">
      <Decorations section="profile" />
      <SectionWrapper className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">个人介绍</h2>
          <div className="accent-line mx-auto" />
          <p className="section-subtitle">About Me</p>
        </div>
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-2 flex flex-col items-center md:items-start">
            <motion.div
              className="w-40 md:w-48 rounded-2xl overflow-hidden bg-card mb-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] cursor-pointer group aspect-[5/7]"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={() => setGalleryOpen(true)}
            >
              <img src="/profile/first.jpg" alt="avatar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </motion.div>
            <h3 className="text-xl font-medium text-primary mb-1">吴欣鸿</h3>
            <p className="text-sm text-muted">Tammy · 产品经理实习生</p>
            <span className="text-xs text-muted mt-1 opacity-60">点击头像查看照片</span>
          </div>
          <div className="md:col-span-3 space-y-8">
            <div>
              <p className="text-base text-primary/80 leading-relaxed">
                软件工程专业大三在读，具备产品思维的产品经理实习生，熟练掌握需求分析、原型设计及全流程推进。
                曾于成都侣途出行实习期间，主导 C 端用户需求收集与优先级划分，输出 30+ 需求清单，推动 80% 核心功能上线，
                并独立负责内容运营实现周均新增 400+ 用户，兼具产品策划与增长落地能力。
              </p>
              <p className="text-base text-primary/80 leading-relaxed mt-4">
                在校园二手交易课程项目中，独立撰写 PRD 并完成高保真原型设计，具备从调研到交付的完整闭环经验。
                熟练掌握墨刀、ProcessOn、Excel 数据分析等工具，善于用数据驱动决策。
                "学创杯"省一等奖得主，逻辑清晰，执行力强，一周内可到岗。
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
                <motion.div key={s.label} className="card-soft text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}>
                  <p className="text-2xl font-light mc-text mb-1">{s.value}</p>
                  <p className="text-xs text-muted">{s.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="card-soft !p-6">
              <h4 className="text-sm font-medium text-primary mb-3 tracking-wide">联系方式</h4>
              <div className="grid sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-muted">
                <span>15172633813</span>
                <span>tammy0720@foxmail.com</span>
                <span className="sm:col-span-2">湖北省武汉市江岸区御江苑</span>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
      <PhotoModal images={avatarGallery} open={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </section>
  )
}
