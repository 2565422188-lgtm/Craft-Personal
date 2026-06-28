/*
 * Navbar
 * 顶部固定浅色简约导航栏，点击锚点平滑滚动至对应区块
 * Logo 使用 react-router Link 支持多页面导航，锚点兼容首页与详情页
 */
import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const NAV_LINKS = [
  { label: '首页', href: '#hero' },
  { label: '个人介绍', href: '#profile' },
  { label: '项目经历', href: '#projects' },
  { label: '工作经历', href: '#work' },
  { label: '个人优势', href: '#skills' },
  { label: '校园经历', href: '#campus' },
  { label: '兴趣爱好', href: '#hobbies' },
  { label: '留言', href: '#message' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (e, href) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.04)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-content mx-auto flex items-center justify-between h-16 px-6 md:px-12 lg:px-16">
        <Link to="/" className="text-lg font-medium tracking-wider text-primary/80 hover:text-primary transition-colors">
          TAMMY
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-sm text-muted hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
        <MobileMenu location={location} navigate={navigate} />
      </div>
    </nav>
  )
}

function MobileMenu({ location, navigate }) {
  const [open, setOpen] = useState(false)

  const handleNav = (e, href) => {
    e.preventDefault()
    setOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-label="菜单"
        className="flex flex-col gap-1 p-2"
      >
        <span className={`block w-5 h-[1.5px] bg-primary transition-all ${open ? 'rotate-45 translate-y-[3px]' : ''}`} />
        <span className={`block w-5 h-[1.5px] bg-primary transition-all ${open ? 'opacity-0' : ''}`} />
        <span className={`block w-5 h-[1.5px] bg-primary transition-all ${open ? '-rotate-45 -translate-y-[3px]' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-sm">
          <div className="flex flex-col px-6 py-4 gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-sm text-muted hover:text-primary py-1 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
