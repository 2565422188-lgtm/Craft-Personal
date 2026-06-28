import SectionWrapper from './SectionWrapper'
import Decorations from './Decorations'

const skillGroups = [
  {
    title: '产品工具',
    items: ['墨刀', 'Figma', 'ProcessOn', 'Visio'],
    desc: '可撰写 PRD / 复盘文档，Excel 数据分析',
  },
  {
    title: '专业技术',
    items: ['Java', 'Hive', '计算机网络', '操作系统'],
    desc: '软件工程专业课程基础扎实',
  },
  {
    title: '竞赛荣誉',
    items: ['学创杯 省一等奖', '操作系统技能创新挑战赛 华中二等奖'],
    desc: 'CET4 鸿蒙应用开发初级证书',
  },
]

const icons = ['tools', 'code', 'award']

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-white">
      <Decorations section="skills" />
      <SectionWrapper className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">个人优势</h2>
          <div className="accent-line mx-auto" />
          <p className="section-subtitle">Skills and Strengths</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <div key={group.title} className="card-soft">
              <span className="block text-xs mc-text tracking-widest uppercase mb-2">{icons[idx]}</span>
              <h3 className="text-lg font-medium text-primary mb-3">{group.title}</h3>
              <ul className="space-y-1.5 mb-3">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-primary/70 flex items-center gap-2">
                    <span className="block w-1 h-1 rounded-full mc-dot/60 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted leading-relaxed">{group.desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  )
}
