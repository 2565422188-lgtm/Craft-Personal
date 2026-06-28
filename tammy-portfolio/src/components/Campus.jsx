import SectionWrapper from './SectionWrapper'
import Decorations from './Decorations'

const experiences = [
  {
    title: '班级班长',
    icon: 'people',
    highlight: '',
    desc: '统筹协调全班日常事务，对接老师与同学，组织班级团建、学业互助小组，维护班级日常秩序，凝聚班级氛围，高效落地各项班级事务。',
  },
  {
    title: '学院外联部部长',
    icon: 'handshake',
    highlight: '20000+ 元',
    desc: '统筹校内外联活动，对接校外优质商家资源，累计拉取赞助资金 20000+ 元，全方位支撑学院文艺、学术、竞赛等多场线下大型活动顺利落地。',
  },
  {
    title: '武汉足协裁判员',
    icon: 'sports',
    highlight: '100+ 场',
    desc: '持证专业足球赛事裁判，累计执法各级赛事 100+ 场，熟练掌握赛事规则，具备专业的赛事统筹、现场协调与突发问题处理能力。',
  },
]

export default function Campus() {
  return (
    <section id="campus" className="relative py-24 md:py-32 bg-white">
      <Decorations section="campus" />
      <SectionWrapper className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">校园经历</h2>
          <div className="accent-line mx-auto" />
          <p className="section-subtitle">Campus Experience</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {experiences.map((exp, idx) => (
            <div key={exp.title} className="card-soft p-5 flex flex-col">
              <span className="text-lg block mb-2">{exp.icon === 'people' ? 'group' : exp.icon === 'handshake' ? 'connect' : 'sport'}</span>
              <h3 className="text-sm font-medium text-primary mb-2 leading-snug">
                {exp.title}
                {exp.highlight && <span className="ml-2 text-base font-light mc-text">{exp.highlight}</span>}
              </h3>
              <p className="text-sm text-primary/70 leading-relaxed flex-1">{exp.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-muted">
          <span className="inline-block bg-white/70 px-4 py-2 rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.04)] text-xs">
            CET4 鸿蒙应用开发初级证书 专业前 5%
          </span>
        </div>
      </SectionWrapper>
    </section>
  )
}
