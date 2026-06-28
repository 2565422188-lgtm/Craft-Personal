/*
 * App — 主入口
 * 配置 BrowserRouter 路由与全局动态背景
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProjectDetail from './components/ProjectDetail'
import AnimatedBackground from './components/AnimatedBackground'

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedBackground />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
    </BrowserRouter>
  )
}