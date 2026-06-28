import { useState } from "react"
import SectionWrapper from "./SectionWrapper"
import Decorations from "./Decorations"

export default function Message() {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return

    setLoading(true)
    const fd = new FormData()
    fd.append('access_key', '6338a4a4-ba58-42f3-8cfa-4c80449c4fae')
    fd.append('name', name.trim())
    fd.append('message', message.trim())

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: fd,
    })
      .then((r) => r.json())
      .then((r) => {
        if (r.success) {
          setSubmitted(true)
          setName("")
          setMessage("")
          setTimeout(() => setSubmitted(false), 2500)
        }
      })
      .catch(() => alert("send failed, try later"))
      .finally(() => setLoading(false))
  }
  return (
    <section id="message" className="relative py-24 md:py-32 bg-white">
      <Decorations section="message" />
      <SectionWrapper className="section-container max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="section-title">留言</h2>
          <div className="accent-line mx-auto" />
          <p className="text-sm text-muted leading-relaxed max-w-md mx-auto">欢迎交流产品思路、实习合作、项目建议，留下你的想法</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="msg-name" className="block text-xs text-muted mb-2 tracking-wide">姓名</label>
            <input id="msg-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="你的名字"
              className="w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-muted/50 focus:outline-none focus:border-accent/40 focus:bg-white transition-all duration-300" />
          </div>
          <div>
            <label htmlFor="msg-content" className="block text-xs text-muted mb-2 tracking-wide">留言内容</label>
            <textarea id="msg-content" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="在这里写下你想说的话"
              className="w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-muted/50 resize-none focus:outline-none focus:border-accent/40 focus:bg-white transition-all duration-300" />
          </div>
          <div className="text-center">
            <button type="submit" className="btn-solid px-10 py-3 text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={!name.trim() || !message.trim() || loading}>
              {loading ? '发送中...' : submitted ? '已发送 ✓' : '发送留言'}
            </button>
          </div>
        </form>
      </SectionWrapper>
    </section>
  )
}
