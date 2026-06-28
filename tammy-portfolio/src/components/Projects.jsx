/*
 * Projects — 精选项目模块
 * 紧凑卡片布局 + 序号视觉锚点 + 左侧 accent 竖条
 */
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import Decorations from './Decorations'

const projects = [
  {
    title: '侣途出行小程序',
    role: '需求分析助理',
    slug: 'lvtu',
    tags: ['需求分析', '用户分层', '产品优化', '内容运营'],
    summary: '参与 C 端产品从 0 到 1 搭建，主导用户需求收集与优先级划分，同时负责内容运营实现周均 400+ 用户转化。',
    points: [
      '梳理 30+ 用户需求并进行分层排序，明确核心功能优先级，推动 80% 需求上线',
      '协助完成竞品调研与功能对标分析，支撑产品迭代决策',
      '独立负责产品配套内容运营，输出文案与短视频，稳定实现周 400+ 用户转化',
      '优化预订转化路径，将核心流程从 5 步压缩至 3 步，参与方案评审提升团队协作效率',
    ],
  },
  {
    title: '闲转校园二手小程序',
    role: '需求负责人（课程项目）',
    slug: 'xianzhuan',
    tags: ['用户调研', 'PRD', '高保真原型', '墨刀'],
    summary: '校园闲置资源循环流通平台，从 0 到 1 完成用户调研、需求分析到原型输出的完整产品闭环。',
    points: [
      '发起 1000+ 份问卷投放与 20+ 人次深度用户访谈，精准定位核心需求与差异化切入角度',
      '输出完整 PRD 文档，涵盖多端用户故事、功能验收标准与版本迭代路线图',
      '使用墨刀完成首页推荐、发布闲置、即时通讯、个人中心四大模块高保真原型',
      '通过 20 人可用性测试，核心功能满意度达 87%，获课程导师 A 级评价',
    ],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 bg-white">
      <Decorations section="projects" />
      <SectionWrapper className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">项目经历</h2>
          <div className="accent-line mx-auto" />
          <p className="section-subtitle">Projects</p>
        </div>

        <div className="space-y-5">
          {projects.map((project, idx) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="block group">
              <motion.div className="relative bg-white rounded-2xl overflow-hidden transition-all duration-400 shadow-[0_1px_4px_rgba(0,0,0,0.03)] group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.12, duration: 0.5 }}
              >
              <div className="absolute left-0 top-0 bottom-0 w-[3px] mc-bg/50 rounded-r-sm transition-all duration-300 mc-hover-bg" />
                <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gray-200/40 to-transparent hidden md:block" />
                <div className="pl-6 pr-5 md:pl-8 md:pr-6 py-4 md:py-5 relative">
                  {/* Right-side watermark */}
                  <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none select-none hidden md:block leading-none">
                    <span className="text-[120px] font-bold mc-text tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg md:text-xl font-light mc-text/15 tabular-nums shrink-0">{String(idx + 1).padStart(2, '0')}</span>
                    <div className="flex items-center gap-3 flex-wrap min-w-0">
                      <h3 className="text-base md:text-lg font-medium text-primary truncate">{project.title}</h3>
                      <span className="text-[10px] mc-text mc-bg/8 px-2.5 py-0.5 rounded-full tracking-wide shrink-0">{project.role}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] text-muted/70 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100/60">{tag}</span>
                    ))}
                  </div>
                  <p className="text-sm md:text-[15px] text-primary/70 leading-relaxed mb-3 md:max-w-[85%]">{project.summary}</p>
                  <ul className="space-y-1.5 mb-3">
                    {project.points.map((point, i) => (
                      <motion.li key={i} className="text-sm md:text-[15px] text-primary/70 flex items-start gap-2 leading-relaxed md:max-w-[85%]"
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.12 + i * 0.06, duration: 0.35 }}
                      >
                        <span className="block w-[3px] h-[3px] rounded-full mc-dot/50 mt-[9px] shrink-0" />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="text-xs mc-text-dim flex items-center gap-1 transition-all duration-200 group-hover:gap-2 mc-hover-text">
                    查看完整详情
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 2L8 6L4 10" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </section>
  )
}
