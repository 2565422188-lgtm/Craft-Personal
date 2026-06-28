import { motion } from 'framer-motion'

/* ---- SVG Primitives ---- */
function FourStar({ className }) { return <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C12 8 12 8 12 12C12 16 12 16 12 24C12 16 12 16 12 12C12 8 12 8 12 0Z"/><path d="M0 12C8 12 8 12 12 12C16 12 16 12 24 12C16 12 16 12 12 12C8 12 8 12 0 12Z"/></svg> }
function FiveStar({ className }) { return <svg className={className} viewBox="0 0 26 26" fill="currentColor"><path d="M13 2L15.8 9.8H24.2L17.2 14.6L19.5 22.4L13 17.8L6.5 22.4L8.8 14.6L1.8 9.8H10.2Z"/></svg> }
function Flower({ className }) { return <svg className={className} viewBox="0 0 32 32" fill="currentColor"><circle cx="16" cy="5" r="6"/><circle cx="5" cy="16" r="6"/><circle cx="27" cy="16" r="6"/><circle cx="16" cy="27" r="6"/><circle cx="16" cy="16" r="5" fill="white" opacity="0.6"/></svg> }
function Heart({ className }) { return <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.4L10.6 20C5.4 15.4 2 12.3 2 8.5C2 5.4 4.4 3 7.5 3C9.2 3 10.9 3.8 12 5.1C13.1 3.8 14.8 3 16.5 3C19.6 3 22 5.4 22 8.5C22 12.3 18.6 15.4 13.4 20L12 21.4Z"/></svg> }
function Bubble({ className }) { return <svg className={className} viewBox="0 0 44 34" fill="currentColor"><rect x="2" y="2" width="38" height="24" rx="5"/><polygon points="10,26 16,26 8,34"/></svg> }
function Folder({ className }) { return <svg className={className} viewBox="0 0 44 32" fill="currentColor"><path d="M2 6C2 4.9 2.9 4 4 4H18L20 8H40C41.1 8 42 8.9 42 10V28C42 29.1 41.1 30 40 30H4C2.9 30 2 29.1 2 28V6Z"/></svg> }
function Megaphone({ className }) { return <svg className={className} viewBox="0 0 40 32" fill="currentColor"><path d="M4 12H8V24H4C2.9 24 2 23.1 2 22V14C2 12.9 2.9 12 4 12Z"/><path d="M8 12L24 4V26C24 26 12 20 8 20V12Z"/><circle cx="28" cy="12" r="4" opacity="0.5"/></svg> }
function Trophy({ className }) { return <svg className={className} viewBox="0 0 28 32" fill="currentColor"><path d="M6 2H22V12C22 15.3 19.3 18 16 18H12C8.7 18 6 15.3 6 12V2Z"/><rect x="9" y="18" width="10" height="4" rx="1"/><rect x="10" y="22" width="8" height="6" rx="1"/><path d="M4 2H2C2 8 4 10 4 10" stroke="currentColor" strokeWidth="1.5" fill="none"/><path d="M24 2H26C26 8 24 10 24 10" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg> }
function DashedArrow({ className }) { return <svg className={className} viewBox="0 0 80 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3"><path d="M0 8H70M70 8L62 2M70 8L62 14" strokeLinecap="round" strokeLinejoin="round"/></svg> }
function WavyLine({ className }) { return <svg className={className} viewBox="0 0 80 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"><path d="M0 8C10 2 20 14 30 8C40 2 50 14 60 8C65 5 75 5 80 8"/></svg> }
function DotCluster({ className }) { return <svg className={className} viewBox="0 0 40 10" fill="currentColor"><circle cx="4" cy="5" r="2"/><circle cx="14" cy="5" r="1.5"/><circle cx="24" cy="5" r="2"/><circle cx="34" cy="5" r="1"/></svg> }
function OfficePerson({ className }) { return <svg className={className} viewBox="0 0 48 56" fill="currentColor"><circle cx="24" cy="10" r="7"/><rect x="16" y="18" width="16" height="14" rx="3"/><rect x="8" y="22" width="8" height="4" rx="1.5"/><rect x="32" y="22" width="8" height="4" rx="1.5"/><rect x="4" y="34" width="40" height="3" rx="1"/><rect x="10" y="37" width="4" height="12" rx="1"/><rect x="34" y="37" width="4" height="12" rx="1"/><rect x="28" y="24" width="10" height="8" rx="1" opacity="0.3"/></svg> }

/* ---- Floating animation wrapper ---- */
function Float({ children, className, delay = 0, dur = 5 }) {
  return <motion.div className={className} animate={{ y: [-4, 4, -4] }} transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}>{children}</motion.div>
}

/* ---- Section Decors ---- */
export function HeroDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    {/* 四角花朵 + 星星 */}
    <Flower className="absolute top-10 left-[4%] text-macaron-orange opacity-[0.06] w-11 h-11" />
    <FiveStar className="absolute top-6 right-[6%] text-macaron-blue opacity-[0.06] w-8 h-8" />
    <Flower className="absolute bottom-28 left-[5%] text-macaron-pink opacity-[0.13] w-9 h-9" />
    <FiveStar className="absolute bottom-20 right-[4%] text-macaron-yellow opacity-[0.06] w-7 h-7" />
    <FourStar className="absolute top-1/4 right-[3%] text-macaron-orange opacity-[0.06] w-5 h-5" />
    <Flower className="absolute top-1/2 left-[2%] text-macaron-purple opacity-[0.06] w-7 h-7" />
    {/* 标题两侧 */}
    <Float delay={0} dur={5} className="absolute top-[34%] left-[10%] text-macaron-blue opacity-[0.06]"><FourStar className="w-6 h-6" /></Float>
    <Float delay={1} dur={6} className="absolute top-[32%] right-[12%] text-macaron-pink opacity-[0.06]"><FourStar className="w-5 h-5" /></Float>
    <Float delay={2} dur={7} className="absolute top-[52%] left-[14%] text-macaron-yellow opacity-[0.13]"><FiveStar className="w-5 h-5" /></Float>
    <Float delay={0.5} dur={4} className="absolute top-[50%] right-[15%] text-macaron-mint opacity-[0.06]"><Heart className="w-5 h-5" /></Float>
    {/* 波浪 + 虚线 */}
    <WavyLine className="absolute top-[58%] left-[3%] text-macaron-mint opacity-[0.13] w-20 h-4" />
    <WavyLine className="absolute top-[75%] right-[5%] text-macaron-yellow opacity-[0.06] w-14 h-3 rotate-[10deg]" />
    <DashedArrow className="absolute top-[62%] left-[2%] text-macaron-blue opacity-[0.06] w-24 h-4" />
    <DashedArrow className="absolute bottom-[15%] right-[3%] text-macaron-pink opacity-[0.06] w-16 h-3 rotate-[30deg]" />
    {/* 底部装饰带 */}
    <DotCluster className="absolute bottom-[5%] left-[15%] text-macaron-mint opacity-[0.06] w-16 h-3" />
    <DotCluster className="absolute bottom-[5%] right-[20%] text-macaron-blue opacity-[0.06] w-14 h-3" />
    <Bubble className="absolute bottom-[12%] left-[8%] text-macaron-yellow opacity-[0.06] w-8 h-6" />
  </div>)
}

export function ProfileDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <OfficePerson className="absolute top-[12%] right-[4%] text-macaron-blue opacity-[0.06] w-16 h-[72px]" />
    <Heart className="absolute top-[35%] right-[2%] text-macaron-pink opacity-[0.13] w-7 h-7" />
    <FourStar className="absolute top-[20%] left-[3%] text-macaron-yellow opacity-[0.06] w-6 h-6" />
    <FiveStar className="absolute bottom-[25%] left-[4%] text-macaron-orange opacity-[0.06] w-5 h-5" />
    <Bubble className="absolute top-[45%] left-[2%] text-macaron-mint opacity-[0.06] w-7 h-5" />
    <Trophy className="absolute bottom-[35%] right-[3%] text-macaron-yellow opacity-[0.06] w-6 h-7" />
    <DotCluster className="absolute top-[8%] left-[25%] text-macaron-blue opacity-[0.06] w-12 h-3" />
    <DotCluster className="absolute bottom-[10%] right-[15%] text-macaron-pink opacity-[0.06] w-10 h-2" />
    <WavyLine className="absolute top-[60%] left-[1%] text-macaron-mint opacity-[0.06] w-12 h-3" />
    <Float delay={0} dur={5} className="absolute top-[50%] left-[5%] text-macaron-purple opacity-[0.06]"><FourStar className="w-4 h-4" /></Float>
  </div>)
}

export function ProjectsDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <Folder className="absolute top-[8%] left-[3%] text-macaron-orange opacity-[0.06] w-11 h-9" />
    <Bubble className="absolute top-[14%] right-[4%] text-macaron-blue opacity-[0.06] w-10 h-8" />
    <FiveStar className="absolute top-[35%] left-[2%] text-macaron-yellow opacity-[0.13] w-5 h-5" />
    <FourStar className="absolute bottom-[30%] right-[3%] text-macaron-pink opacity-[0.06] w-6 h-6" />
    <Megaphone className="absolute bottom-[15%] left-[4%] text-macaron-pink opacity-[0.06] w-8 h-7" />
    <Trophy className="absolute top-[50%] right-[2%] text-macaron-yellow opacity-[0.06] w-5 h-6" />
    <DotCluster className="absolute top-[4%] right-[20%] text-macaron-mint opacity-[0.06] w-14 h-3" />
    <DotCluster className="absolute bottom-[8%] left-[12%] text-macaron-blue opacity-[0.06] w-10 h-2" />
    <WavyLine className="absolute top-[60%] right-[1%] text-macaron-mint opacity-[0.06] w-12 h-3 rotate-[15deg]" />
    <DashedArrow className="absolute bottom-[20%] right-[5%] text-macaron-blue opacity-[0.06] w-14 h-3 rotate-[180deg]" />
    <Float delay={0} dur={6} className="absolute top-[25%] left-[5%] text-macaron-orange opacity-[0.13]"><FourStar className="w-4 h-4" /></Float>
  </div>)
}

export function WorkDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <Folder className="absolute top-[12%] right-[3%] text-macaron-mint opacity-[0.06] w-10 h-8" />
    <FiveStar className="absolute top-[30%] left-[3%] text-macaron-yellow opacity-[0.13] w-6 h-6" />
    <FourStar className="absolute bottom-[25%] right-[4%] text-macaron-pink opacity-[0.06] w-5 h-5" />
    <Bubble className="absolute bottom-[15%] left-[4%] text-macaron-blue opacity-[0.06] w-8 h-6" />
    <Flower className="absolute top-[6%] left-[5%] text-macaron-orange opacity-[0.06] w-8 h-8" />
    <DotCluster className="absolute top-[5%] left-[20%] text-macaron-blue opacity-[0.06] w-12 h-3" />
    <DotCluster className="absolute bottom-[10%] left-[15%] text-macaron-pink opacity-[0.06] w-10 h-2" />
    <WavyLine className="absolute bottom-[12%] left-[3%] text-macaron-mint opacity-[0.06] w-16 h-3 rotate-[-5deg]" />
    <DashedArrow className="absolute top-[45%] right-[2%] text-macaron-yellow opacity-[0.06] w-12 h-3" />
    <Float delay={1} dur={5} className="absolute top-[50%] left-[2%] text-macaron-purple opacity-[0.06]"><FourStar className="w-4 h-4" /></Float>
  </div>)
}

export function SkillsDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <Trophy className="absolute top-[8%] right-[3%] text-macaron-yellow opacity-[0.06] w-8 h-9" />
    <FiveStar className="absolute top-[28%] left-[3%] text-macaron-blue opacity-[0.13] w-6 h-6" />
    <FourStar className="absolute bottom-[20%] right-[6%] text-macaron-orange opacity-[0.06] w-5 h-5" />
    <Flower className="absolute bottom-[8%] left-[4%] text-macaron-pink opacity-[0.06] w-7 h-7" />
    <Folder className="absolute top-[45%] right-[2%] text-macaron-mint opacity-[0.06] w-7 h-6" />
    <DotCluster className="absolute top-[4%] left-[30%] text-macaron-mint opacity-[0.06] w-12 h-3" />
    <DotCluster className="absolute bottom-[8%] left-[6%] text-macaron-pink opacity-[0.06] w-10 h-2" />
    <WavyLine className="absolute top-[55%] left-[1%] text-macaron-blue opacity-[0.06] w-12 h-3" />
    <DashedArrow className="absolute bottom-[30%] right-[2%] text-macaron-yellow opacity-[0.06] w-12 h-3 rotate-[160deg]" />
    <Float delay={0.5} dur={5} className="absolute top-[35%] right-[5%] text-macaron-purple opacity-[0.06]"><FiveStar className="w-4 h-4" /></Float>
  </div>)
}

export function CampusDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <Folder className="absolute top-[8%] left-[3%] text-macaron-blue opacity-[0.06] w-10 h-8" />
    <Trophy className="absolute top-[12%] right-[4%] text-macaron-yellow opacity-[0.06] w-7 h-8" />
    <FiveStar className="absolute bottom-[22%] left-[3%] text-macaron-orange opacity-[0.13] w-6 h-6" />
    <FourStar className="absolute bottom-[18%] right-[4%] text-macaron-pink opacity-[0.06] w-5 h-5" />
    <Flower className="absolute top-[45%] left-[2%] text-macaron-mint opacity-[0.06] w-6 h-6" />
    <Bubble className="absolute top-[38%] right-[3%] text-macaron-purple opacity-[0.06] w-7 h-5" />
    <DotCluster className="absolute top-[4%] left-[45%] text-macaron-mint opacity-[0.06] w-12 h-3" />
    <DotCluster className="absolute bottom-[6%] left-[20%] text-macaron-blue opacity-[0.06] w-10 h-2" />
    <WavyLine className="absolute bottom-[12%] left-[5%] text-macaron-pink opacity-[0.06] w-14 h-3" />
    <Float delay={0} dur={6} className="absolute top-[25%] left-[6%] text-macaron-yellow opacity-[0.06]"><FourStar className="w-4 h-4" /></Float>
  </div>)
}

export function HobbiesDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <FourStar className="absolute top-[10%] left-[3%] text-macaron-orange opacity-[0.06] w-6 h-6" />
    <FiveStar className="absolute top-[6%] right-[5%] text-macaron-blue opacity-[0.13] w-6 h-6" />
    <Flower className="absolute bottom-[18%] left-[3%] text-macaron-pink opacity-[0.06] w-8 h-8" />
    <FiveStar className="absolute bottom-[12%] right-[4%] text-macaron-yellow opacity-[0.06] w-5 h-5" />
    <Bubble className="absolute top-[40%] right-[2%] text-macaron-mint opacity-[0.06] w-6 h-5" />
    <Heart className="absolute top-[55%] left-[2%] text-macaron-pink opacity-[0.06] w-5 h-5" />
    <DotCluster className="absolute top-[3%] left-[35%] text-macaron-mint opacity-[0.06] w-14 h-3" />
    <DotCluster className="absolute bottom-[4%] right-[15%] text-macaron-blue opacity-[0.06] w-10 h-2" />
    <Float delay={1.5} dur={5} className="absolute top-[30%] left-[5%] text-macaron-purple opacity-[0.06]"><FourStar className="w-4 h-4" /></Float>
  </div>)
}

export function MessageDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <Megaphone className="absolute top-[14%] left-[6%] text-macaron-orange opacity-[0.06] w-9 h-8" />
    <Bubble className="absolute top-[8%] right-[5%] text-macaron-blue opacity-[0.06] w-11 h-9" />
    <FourStar className="absolute bottom-[28%] left-[4%] text-macaron-yellow opacity-[0.13] w-5 h-5" />
    <Heart className="absolute bottom-[22%] right-[5%] text-macaron-pink opacity-[0.06] w-6 h-6" />
    <FiveStar className="absolute top-[45%] right-[3%] text-macaron-mint opacity-[0.06] w-4 h-4" />
    <Flower className="absolute bottom-[8%] left-[5%] text-macaron-purple opacity-[0.06] w-6 h-6" />
    <DotCluster className="absolute top-[3%] left-[28%] text-macaron-mint opacity-[0.06] w-12 h-3" />
    <DotCluster className="absolute bottom-[5%] right-[20%] text-macaron-blue opacity-[0.06] w-10 h-2" />
    <WavyLine className="absolute top-[55%] left-[2%] text-macaron-yellow opacity-[0.06] w-12 h-3" />
    <Float delay={0} dur={5} className="absolute top-[30%] left-[8%] text-macaron-orange opacity-[0.06]"><FourStar className="w-4 h-4" /></Float>
  </div>)
}

export function FooterDecor() {
  return (<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <Flower className="absolute top-[10%] left-[4%] text-macaron-orange opacity-[0.06] w-10 h-10" />
    <Flower className="absolute top-[6%] right-[5%] text-macaron-pink opacity-[0.06] w-9 h-9" />
    <FiveStar className="absolute bottom-[30%] left-[4%] text-macaron-blue opacity-[0.13] w-6 h-6" />
    <FourStar className="absolute bottom-[25%] right-[5%] text-macaron-yellow opacity-[0.13] w-5 h-5" />
    <Heart className="absolute top-[40%] left-[3%] text-macaron-pink opacity-[0.06] w-6 h-6" />
    <Bubble className="absolute top-[55%] right-[3%] text-macaron-mint opacity-[0.06] w-7 h-5" />
    <DashedArrow className="absolute top-[48%] left-[3%] text-macaron-mint opacity-[0.06] w-20 h-3 rotate-[180deg]" />
    <WavyLine className="absolute bottom-[12%] right-[5%] text-macaron-blue opacity-[0.06] w-16 h-3" />
    <DotCluster className="absolute top-[4%] left-[40%] text-macaron-mint opacity-[0.06] w-14 h-3" />
    <DotCluster className="absolute bottom-[6%] left-[15%] text-macaron-blue opacity-[0.06] w-12 h-2" />
    <Float delay={0} dur={6} className="absolute top-[20%] left-[12%] text-macaron-yellow opacity-[0.06]"><FourStar className="w-4 h-4" /></Float>
    <Float delay={2} dur={7} className="absolute top-[15%] right-[10%] text-macaron-purple opacity-[0.06]"><FiveStar className="w-4 h-4" /></Float>
  </div>)
}

const decorMap = {
  hero: HeroDecor, profile: ProfileDecor, projects: ProjectsDecor,
  work: WorkDecor, skills: SkillsDecor, campus: CampusDecor,
  hobbies: HobbiesDecor, message: MessageDecor, footer: FooterDecor,
}

export default function Decorations({ section }) {
  const C = decorMap[section]
  return C ? <C /> : null
}