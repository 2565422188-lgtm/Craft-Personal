/*
 * WorkExperience — 工作经历模块
 * 左侧时间线 + 右侧卡片内容布局，浅色简约风格
 */
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import Decorations from './Decorations'

const experiences = [
  {
    period: '2024.02 — 2025.11',
    company: '成都侣途出行有限公司',
    role: '综合运营（实习生）',
    points: [
      '参与小程序产品搭建与迭代，梳理用户需求、优化页面交互，配合团队完成功能落地与上线测试。',
      '负责产品配套内容运营，独立完成文案编辑、视频剪辑及用户留存工作，稳定实现周 400+ 用户转化。',
    ],
  },
  {
    period: '2024.08 — 2026.02',
    company: '迪卡侬（上海）体育用品有限公司武汉滨江天街分公司',
    role: '销售助理',
    points: [
      '门店运营与活动执行：落地门店营销活动，跟进活动策划、执行及数据复盘，优化活动流程与用户触达方式。',
      '负责部门产品数据统计、库存盘点与精细化管理，优化核对流程，将库存准确率稳定保持 99% 以上。',
    ],
  },
  {
    period: '2026.04 — 至今',
    company: 'lululemon 武商梦时代',
    role: '产品教育家',
    points: [
      '社群运营与活动落地：参与门店社群运营与城市线下活动执行，单场活动参与人数超 100 人。',
    ],
  },
]

export default function WorkExperience() {
  return (
    <section id="work" className="relative py-24 md:py-32 bg-white">
      <Decorations section="work" />
      <SectionWrapper className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">工作经历</h2>
          <div className="accent-line mx-auto" />
          <p className="section-subtitle">Work Experience</p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gray-200 -translate-x-1/2" />

          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0
            return (
              <motion.div
                key={exp.company}
                className="relative flex items-start gap-6 md:gap-0 mb-12 last:mb-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.12, duration: 0.5 }}
              >
              <div className="relative z-10 shrink-0 w-[38px] flex items-start justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                  <span className="block w-2.5 h-2.5 rounded-full mc-bg/60 border-2 border-white shadow-sm" />
                </div>

                <div className={`hidden md:block md:w-[calc(50%-28px)] ${isLeft ? 'md:text-right md:pr-8' : 'md:order-3 md:pl-8'}`}>
                  <span className="text-xs text-muted/70 tracking-wide whitespace-nowrap">{exp.period}</span>
                </div>

                <div className={`flex-1 md:w-[calc(50%-28px)] ${isLeft ? 'md:order-3' : 'md:order-1'}`}>
                  <div className="card-soft !p-5 md:!p-6">
                    <span className="md:hidden text-xs text-muted/70 tracking-wide block mb-2">{exp.period}</span>
                    <h3 className="text-base font-medium text-primary mb-1">{exp.company}</h3>
                    <span className="inline-block text-xs mc-text mc-bg/10 px-3 py-0.5 rounded-full mb-3">
                      {exp.role}
                    </span>
                    <ul className="space-y-2">
                      {exp.points.map((point, i) => (
                        <li key={i} className="text-sm text-primary/70 flex items-start gap-2 leading-relaxed">
                          <span className="block w-1 h-1 rounded-full mc-dot/60 mt-2 shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </SectionWrapper>
    </section>
  )
}
