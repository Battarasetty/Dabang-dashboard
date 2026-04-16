import { useState } from 'react'
import { Bell, Shield, User, Palette, Globe, CreditCard } from 'lucide-react'

export default function Settings() {
  const [form, setForm] = useState({ name: 'Musfiq Admin', email: 'musfiq@dabang.com', phone: '+1 555-0100', notifications: true, newsletter: false, twofa: true })

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const Toggle = ({ value, onChange }) => (
    <div onClick={() => onChange(!value)}
      style={{ width: 44, height: 24, background: value ? 'var(--primary)' : 'var(--border)', borderRadius: 100, position: 'relative', cursor: 'pointer', transition: 'background 0.2s' }}>
      <div style={{ width: 18, height: 18, background: 'white', borderRadius: '50%', position: 'absolute', top: 3, left: value ? 23 : 3, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
    </div>
  )

  return (
    <div style={{ maxWidth: 720 }}>
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><User size={18} color="var(--primary)" /><div className="card-title">Profile Settings</div></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { label: 'Full Name', key: 'name', type: 'text' },
            { label: 'Email Address', key: 'email', type: 'email' },
            { label: 'Phone Number', key: 'phone', type: 'tel' },
          ].map(f => (
            <div key={f.key}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>{f.label}</label>
              <input type={f.type} value={form[f.key]} onChange={e => update(f.key, e.target.value)}
                style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 14, fontFamily: 'inherit', outline: 'none', color: 'var(--text)' }} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}>
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Bell size={18} color="var(--primary)" /><div className="card-title">Notifications</div></div>
        </div>
        {[
          { label: 'Push Notifications', desc: 'Get notified about orders and updates', key: 'notifications' },
          { label: 'Newsletter', desc: 'Receive weekly performance reports', key: 'newsletter' },
        ].map(item => (
          <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.desc}</div>
            </div>
            <Toggle value={form[item.key]} onChange={v => update(item.key, v)} />
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Shield size={18} color="var(--primary)" /><div className="card-title">Security</div></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Two-Factor Authentication</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Add an extra layer of security</div>
          </div>
          <Toggle value={form.twofa} onChange={v => update('twofa', v)} />
        </div>
        <div style={{ paddingTop: 16 }}>
          <button className="btn btn-outline">Change Password</button>
        </div>
      </div>
    </div>
  )
}
