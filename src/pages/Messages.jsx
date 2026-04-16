import { useState } from 'react'
import { Send, Search } from 'lucide-react'

const conversations = [
  { id: 1, name: 'Sarah Johnson', last: 'Hey! Is the order shipped?', time: '2m', unread: 2, initials: 'SJ' },
  { id: 2, name: 'Mike Peters', last: 'Thank you for the quick response', time: '15m', unread: 0, initials: 'MP' },
  { id: 3, name: 'Emma Wilson', last: 'Can I change my delivery address?', time: '1h', unread: 1, initials: 'EW' },
  { id: 4, name: 'James Brown', last: 'Order received, very happy!', time: '3h', unread: 0, initials: 'JB' },
  { id: 5, name: 'Lisa Chen', last: 'When will it be restocked?', time: '1d', unread: 0, initials: 'LC' },
]

const chatHistory = {
  1: [
    { from: 'them', text: 'Hi! I placed an order yesterday.', time: '10:30' },
    { from: 'me', text: 'Hello Sarah! Yes, your order is processing.', time: '10:32' },
    { from: 'them', text: 'Hey! Is the order shipped?', time: '10:35' },
  ],
  2: [
    { from: 'them', text: 'I have an issue with my order.', time: '09:10' },
    { from: 'me', text: 'Hi Mike, happy to help! What issue?', time: '09:12' },
    { from: 'them', text: 'Thank you for the quick response', time: '09:20' },
  ],
}

export default function Messages() {
  const [active, setActive] = useState(1)
  const [input, setInput] = useState('')
  const [chats, setChats] = useState(chatHistory)

  const send = () => {
    if (!input.trim()) return
    setChats(prev => ({
      ...prev,
      [active]: [...(prev[active] || []), { from: 'me', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
    }))
    setInput('')
  }

  const activeConvo = conversations.find(c => c.id === active)
  const msgs = chats[active] || []

  return (
    <div className="card" style={{ padding: 0, display: 'flex', height: 'calc(100vh - 140px)', minHeight: 500 }}>
      {/* Sidebar */}
      <div style={{ width: 280, borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 16, borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Messages</div>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input type="text" placeholder="Search..." style={{ width: '100%', paddingLeft: 32, paddingRight: 12, paddingTop: 8, paddingBottom: 8, border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none' }} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {conversations.map(c => (
            <div key={c.id} onClick={() => setActive(c.id)}
              style={{ padding: '12px 16px', display: 'flex', gap: 10, cursor: 'pointer', background: active === c.id ? 'var(--primary-soft)' : 'transparent', borderLeft: active === c.id ? '3px solid var(--primary)' : '3px solid transparent', transition: 'all 0.15s' }}>
              <div className="avatar-initials">{c.initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-light)' }}>{c.time}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.last}</div>
              </div>
              {c.unread > 0 && <div style={{ width: 18, height: 18, background: 'var(--primary)', borderRadius: '50%', color: 'white', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>{c.unread}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="avatar-initials">{activeConvo?.initials}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{activeConvo?.name}</div>
            <div style={{ fontSize: 12, color: 'var(--success)' }}>● Online</div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.from === 'me' ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth: '60%', padding: '10px 14px', borderRadius: 12,
                background: m.from === 'me' ? 'var(--primary)' : 'var(--bg)',
                color: m.from === 'me' ? 'white' : 'var(--text)',
                fontSize: 13, lineHeight: 1.5,
                borderBottomRightRadius: m.from === 'me' ? 4 : 12,
                borderBottomLeftRadius: m.from === 'them' ? 4 : 12,
              }}>
                {m.text}
                <div style={{ fontSize: 10, opacity: 0.7, marginTop: 4, textAlign: 'right' }}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: 16, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
          <input type="text" placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            style={{ flex: 1, padding: '10px 16px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 14, fontFamily: 'inherit', outline: 'none' }} />
          <button className="btn btn-primary" onClick={send}><Send size={15} /></button>
        </div>
      </div>
    </div>
  )
}
