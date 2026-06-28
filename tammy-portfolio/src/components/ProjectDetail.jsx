/*
 * ProjectDetail — 项目详情页
 * 纯文字详情展示，无图片 / 画廊
 * 路由 /projects/:slug，展示完整项目背景、过程、成果
 * 附带返回首页按钮
 */
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const projectData = {
  lvtu: {
    title: '侣途出行小程序',
    role: '需求分析助理',
    tagline: '让每一次短途出行都成为愉快的旅途',
    tags: ['需求分析', '用户分层', '产品优化', '内容运营'],
    sections: [
      {
        title: '项目背景',
        content: '侣途出行是一款面向年轻人的短途出行小程序，提供路线规划、拼车匹配、社交组队等功能。产品处于从 0 到 1 的早期搭建阶段，团队约 10 人，包含产品、设计、开发、运营角色。我的角色是需求分析助理，同时兼任部分内容运营工作，实习周期约 6 个月。'
      },
      {
        title: '用户需求收集与分析',
        content: '面对用户需求分散、优先级不明的现状，我主导了系统的需求收集流程。通过线上问卷投放与微信群主动触达的方式，累计收集到 35 条原始需求。将这些需求按照使用频次、影响广度、开发成本三个维度进行打分排序，划分 P0（核心必做）、P1（重要）、P2（锦上添花）三个优先级层级。最终产出一份包含 30+ 条需求的分层清单与对应的功能矩阵对比表，并在团队评审会上推动各方达成共识。'
      },
      {
        title: '产品优化与迭代落地',
        content: '基于需求优先级清单，我与产品经理协作将预订转化路径作为核心优化点。经过对用户流程的拆解和竞品对标分析，将原本 5 步的预订流程精简为 3 步：搜索 - 选品 - 下单，砍掉了冗余的信息填写步骤。同时在方案评审中主动提出 5 条交互优化建议（如默认填充常用信息、提供模板路线选择），均被团队采纳并进入开发排期。配合开发团队完成了功能落地与上线测试，推动约 80% 的核心需求成功上线。'
      },
      {
        title: '内容运营与用户增长',
        content: '除产品工作外，我还独立负责了产品配套的内容运营。具体包括：撰写小程序使用引导文案与攻略、剪辑短视频投放在小红书和抖音等平台进行用户触达、设计用户留存策略（如新用户首次体验激励）。通过持续的内容输出与用户触达，稳定实现了周均 400+ 的新增用户转化，有效支撑了产品早期的增长目标。'
      },
      {
        title: '成果与收获',
        content: '本次实习让我完整经历了一个 C 端产品从需求到落地的全流程。核心成果包括：(1) 输出 30+ 需求的优先级清单并推动 80% 上线；(2) 预订转化路径优化，核心流程从 5 步压缩至 3 步；(3) 独立运营实现周均 400+ 用户转化。更重要的是通过亲身参与产品全流程，我深入理解了用户分层、需求优先级排序和跨团队协作的方法论，也发现了自己在数据分析与产品决策方面的进一步成长空间。'
      }
    ]
  },
  xianzhuan: {
    title: '闲转校园二手小程序',
    role: '需求负责人（课程项目）',
    tagline: '让校园闲置资源找到下一个主人',
    tags: ['用户调研', 'PRD', '高保真原型', '墨刀'],
    sections: [
      {
        title: '项目背景',
        content: '闲转校园是软件工程课程中的全流程产品设计项目，目标是针对大学生群体设计一款二手交易小程序。团队共 4 人（产品 2 人 + 设计 1 人 + 开发 1 人模拟），周期为 10 周。我担任需求负责人，负责从用户调研到原型输出的完整产品前期流程。课程要求产出完整的 PRD 文档和高保真原型，并通过可用性测试验证设计方案。'
      },
      {
        title: '市场调研与差异化定位',
        content: '项目启动的第一阶段是市场调研。我首先带领团队完成了竞品分析，发现闲鱼、转转等平台在校园场景中存在三个痛点：(1) 跨校交易物流成本高；(2) 缺乏信任机制导致交易纠纷多；(3) 教材类商品在通用平台上搜索筛选效率低。基于这些洞察，我们将产品的核心差异化定位为同校实名认证交易与教材定向流通，围绕信任和效率两个关键词展开产品设计。'
      },
      {
        title: '用户调研与需求挖掘',
        content: '为验证假设并获取定量依据，我设计了包含 18 道问题的调研问卷，覆盖交易习惯、痛点偏好、功能需求等维度。通过班级群、校园社群、表白墙等渠道投放，回收有效问卷 1027 份。问卷数据显示：87% 的学生曾有过闲置物品处理需求；同校免运费是 73% 用户选择平台的首要考虑因素；教材类目是需求最集中的品类（占比 42%）。在定量数据之外，我们还进行了 22 人次半结构式深度访谈（每次 15-20 分钟），深入了解用户在交易过程中的信任顾虑和流程痛点。两类调研交叉验证后，形成了清晰的需求画像与功能优先级建议。'
      },
      {
        title: 'PRD 撰写与原型设计',
        content: '基于调研结论，我独立撰写了完整的产品需求文档（PRD），文档包含以下章节：市场背景与竞品分析、用户画像（3 类典型用户）、功能需求列表（按照 MoSCoW 方法分为 Must/Should/Could/Wont）、用户故事与验收标准、页面流程图与跳转关系、版本迭代路线图。PRD 完成后使用墨刀设计高保真原型，覆盖四大核心模块：首页推荐流（基于地理位置和浏览记录）、发布闲置（拍照智能识别类目）、即时聊天（内置信任评分提示）、个人中心（认证管理加交易记录）。原型包含 30+ 页面，交互逻辑完整可点击演示。'
      },
      {
        title: '成果与收获',
        content: '项目最终通过 20 人可用性测试（均为目标用户群体），核心功能满意度达 87%，PRD 获课程导师 A 级评价。本次项目的核心收获包括：(1) 完整经历了从 0 到 1 的产品设计全流程，深度参与了市场调研、用户访谈、需求分析、原型设计的每个环节；(2) 掌握了定量（问卷）与定性（访谈）结合的调研方法论；(3) 通过 PRD 撰写和墨刀原型实操，建立了从需求到方案的产品化表达能力。这些都为我后续的产品实习打下了扎实的基础。'
      }
    ]
  }
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projectData[slug]

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white">
        <p className="text-muted">项目不存在</p>
        <Link to="/" className="btn-outline">返回首页</Link>
      </div>
    )
  }

  return (
    <div id="project-detail" className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-content mx-auto flex items-center justify-between h-16 px-6 md:px-12 lg:px-16">
          <Link to="/" className="text-sm text-muted hover:text-primary transition-colors flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 3L5 8L10 13" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            返回首页
          </Link>
          <span className="text-sm text-muted hidden sm:block">{project.title}</span>
        </div>
      </div>

      <article className="max-w-content mx-auto px-6 md:px-12 lg:px-16 py-12 md:py-20">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-14">
            <span className="text-xs mc-text tracking-wider uppercase">{project.role}</span>
            <h1 className="text-3xl md:text-5xl font-light text-primary mt-2 mb-3">{project.title}</h1>
            <p className="text-base text-muted">{project.tagline}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.map((t) => (
                <span key={t} className="text-[11px] text-muted/70 mc-bg/8 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {project.sections.map((section, i) => (
              <motion.section
                key={section.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
              >
                <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-3 flex items-center gap-3">
                  <span className="w-5 h-[1px] mc-bg/40" />
                  {section.title}
                </h2>
                <p className="text-sm md:text-[15px] text-primary/80 leading-[1.85]">
                  {section.content}
                </p>
              </motion.section>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link to="/" className="btn-outline flex items-center gap-2 inline-flex">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 3L5 7L9 11" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              返回首页
            </Link>
          </div>
        </motion.div>
      </article>
    </div>
  )
}
