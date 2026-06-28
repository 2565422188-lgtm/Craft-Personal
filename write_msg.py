import os
import os
p = r'C:\Users\25654\Documents\Craft-Personal\tammy-portfolio\src\components\Message.jsx'
c = 'import { useState } from "react"\n'
c += 'import SectionWrapper from "./SectionWrapper"\n'
c += 'import Decorations from "./Decorations"\n'
c += '\n'
c += 'export default function Message() {\n'
c += '  const [name, setName] = useState("")\n'
c += '  const [message, setMessage] = useState("")\n'
c += '  const [submitted, setSubmitted] = useState(false)\n'
c += '  const [loading, setLoading] = useState(false)\n'
c += '\n'
c += '  const handleSubmit = (e) => {\n'
c += '    e.preventDefault()\n'
c += '    if (!name.trim() || !message.trim()) return\n'
c += '\n'
c += '    setLoading(true)\n'
c += '    const fd = new FormData()\n'
c += "    fd.append('access_key', '6338a4a4-ba58-42f3-8cfa-4c80449c4fae')\n"
c += "    fd.append('name', name.trim())\n"
c += "    fd.append('message', message.trim())\n"
c += '\n'
c += "    fetch('https://api.web3forms.com/submit', {\n"
c += "      method: 'POST',\n"
c += '      body: fd,\n'
c += '    })\n'
c += '      .then((r) => r.json())\n'
c += '      .then((r) => {\n'
c += '        if (r.success) {\n'
c += '          setSubmitted(true)\n'
c += '          setName("")\n'
c += '          setMessage("")\n'
c += '          setTimeout(() => setSubmitted(false), 2500)\n'
c += '        }\n'
c += '      })\n'
c += '      .catch(() => alert("send failed, try later"))\n'
c += '      .finally(() => setLoading(false))\n'
c += '  }\n'
c += '  return (\n'
c += "    <section id=\"message\" className=\"relative py-24 md:py-32 bg-white\">\n"
c += "      <Decorations section=\"message\" />\n"
c += "      <SectionWrapper className=\"section-container max-w-2xl\">\n"
c += "        <div className=\"text-center mb-12\">\n"
c += '          <h2 className="section-title">\u7559\u8a00</h2>\n'
c += '          <div className="accent-line mx-auto" />\n'
c += '          <p className="text-sm text-muted leading-relaxed max-w-md mx-auto">\u6b22\u8fce\u4ea4\u6d41\u4ea7\u54c1\u601d\u8def\u3001\u5b9e\u4e60\u5408\u4f5c\u3001\u9879\u76ee\u5efa\u8bae\uff0c\u7559\u4e0b\u4f60\u7684\u60f3\u6cd5</p>\n'
c += "        </div>\n"
c += "        <form onSubmit={handleSubmit} className=\"space-y-6\">\n"
c += "          <div>\n"
c += '            <label htmlFor="msg-name" className="block text-xs text-muted mb-2 tracking-wide">\u59d3\u540d</label>\n'
c += '            <input id="msg-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="\u4f60\u7684\u540d\u5b57"\n'
c += '              className="w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-muted/50 focus:outline-none focus:border-accent/40 focus:bg-white transition-all duration-300" />\n'
c += "          </div>\n"
c += "          <div>\n"
c += '            <label htmlFor="msg-content" className="block text-xs text-muted mb-2 tracking-wide">\u7559\u8a00\u5185\u5bb9</label>\n'
c += '            <textarea id="msg-content" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="\u5728\u8fd9\u91cc\u5199\u4e0b\u4f60\u60f3\u8bf4\u7684\u8bdd"\n'
c += '              className="w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-muted/50 resize-none focus:outline-none focus:border-accent/40 focus:bg-white transition-all duration-300" />\n'
c += "          </div>\n"
c += "          <div className=\"text-center\">\n"
c += '            <button type="submit" className="btn-solid px-10 py-3 text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"\n'
c += '              disabled={!name.trim() || !message.trim() || loading}>\n'
c += "              {loading ? '\u53d1\u9001\u4e2d...' : submitted ? '\u5df2\u53d1\u9001 \u2713' : '\u53d1\u9001\u7559\u8a00'}\n"
c += "            </button>\n"
c += "          </div>\n"
c += "        </form>\n"
c += "      </SectionWrapper>\n"
c += "    </section>\n"
c += "  )\n"
c += '}\n'
with open(p, 'w', encoding='utf-8') as f:
    f.write(c)
print('ok', os.path.getsize(p))
