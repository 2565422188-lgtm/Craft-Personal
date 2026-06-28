/*
 * HomePage — 首页
 * 合成所有分块组件，单页滚动，PC 优先，版心 1700px
 *
 * 如需新增区块：
 *   import NewSection from '../components/NewSection'
 *   在 <Footer /> 前插入 <NewSection />
 */
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Profile from '../components/Profile'
import Projects from '../components/Projects'
import WorkExperience from '../components/WorkExperience'
import Skills from '../components/Skills'
import Campus from '../components/Campus'
import Hobbies from '../components/Hobbies'
import Message from '../components/Message'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Profile />
        <Projects />
        <WorkExperience />
        <Skills />
        <Campus />
        <Hobbies />
        <Message />
      </main>
      <Footer />
    </>
  )
}
