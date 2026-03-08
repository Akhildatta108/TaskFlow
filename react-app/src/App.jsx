import { useState } from 'react'

const CATEGORIES = ['Work', 'Personal', 'Learning', 'Health']

const CAT_COLORS = {
  Work:     { bg: '#1e3a5f', accent: '#4fc3f7', text: '#90caf9' },
  Personal: { bg: '#3b1f5e', accent: '#ce93d8', text: '#e1bee7' },
  Learning: { bg: '#1b4332', accent: '#66bb6a', text: '#a5d6a7' },
  Health:   { bg: '#4a1942', accent: '#f48fb1', text: '#f8bbd0' },
}

const SAMPLE_TASKS = [
  { id: 1, text: 'Build something amazing with React', category: 'Learning', done: false, priority: 'high' },
  { id: 2, text: 'Go for a 30 min walk', category: 'Health', done: false, priority: 'medium' },
  { id: 3, text: 'Read a chapter of a book', category: 'Personal', done: true, priority: 'low' },
]

export default function App() {
  const [tasks, setTasks] = useState(SAMPLE_TASKS)
  const [input, setInput] = useState('')
  const [category, setCategory] = useState('Work')
  const [priority, setPriority] = useState('medium')
  const [filter, setFilter] = useState('all')

  const addTask = () => {
    if (!input.trim()) return
    setTasks([...tasks, {
      id: Date.now(), text: input.trim(),
      category, priority, done: false
    }])
    setInput('')
  }

  const toggle = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const remove = (id) => setTasks(tasks.filter(t => t.id !== id))

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const done = tasks.filter(t => t.done).length

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #0d1b2a 50%, #0a0a0f 100%)',
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      padding: '40px 20px',
      color: '#e0e0e0',
    }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>✅</div>
          <h1 style={{
            margin: 0, fontSize: 36, fontWeight: 800,
            background: 'linear-gradient(90deg, #4fc3f7, #ce93d8)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            letterSpacing: '-1px',
          }}>TaskFlow</h1>
          <p style={{ margin: '8px 0 0', color: '#607080', fontSize: 14 }}>
            Your minimal React task manager
          </p>
          {/* Progress bar */}
          <div style={{ marginTop: 20, background: '#1a1a2e', borderRadius: 99, height: 8, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${tasks.length ? (done / tasks.length) * 100 : 0}%`,
              background: 'linear-gradient(90deg, #4fc3f7, #ce93d8)',
              borderRadius: 99,
              transition: 'width 0.5s ease',
            }} />
          </div>
          <div style={{ fontSize: 12, color: '#607080', marginTop: 6 }}>
            {done} of {tasks.length} tasks complete
          </div>
        </div>

        {/* Add Task Card */}
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16, padding: 24, marginBottom: 20,
          backdropFilter: 'blur(10px)',
        }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            placeholder="What needs to be done?"
            style={{
              width: '100%', background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, padding: '12px 16px', color: '#e0e0e0',
              fontSize: 15, outline: 'none', boxSizing: 'border-box',
              marginBottom: 12,
            }}
          />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {/* Category selector */}
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} style={{
                background: category === cat ? CAT_COLORS[cat].bg : 'rgba(255,255,255,0.04)',
                border: `1px solid ${category === cat ? CAT_COLORS[cat].accent : 'rgba(255,255,255,0.1)'}`,
                color: category === cat ? CAT_COLORS[cat].text : '#607080',
                borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
                fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
              }}>{cat}</button>
            ))}

            {/* Priority selector */}
            {['low', 'medium', 'high'].map(p => (
              <button key={p} onClick={() => setPriority(p)} style={{
                background: priority === p ? (p === 'high' ? '#3d1a1a' : p === 'medium' ? '#2d2a0a' : '#0a2d1a') : 'rgba(255,255,255,0.04)',
                border: `1px solid ${priority === p ? (p === 'high' ? '#f44336' : p === 'medium' ? '#ffeb3b' : '#4caf50') : 'rgba(255,255,255,0.1)'}`,
                color: priority === p ? (p === 'high' ? '#ef9a9a' : p === 'medium' ? '#fff59d' : '#a5d6a7') : '#607080',
                borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
                fontSize: 12, fontWeight: 600, transition: 'all 0.2s', textTransform: 'capitalize',
              }}>{p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '🟢'} {p}</button>
            ))}

            {/* Add button */}
            <button onClick={addTask} style={{
              marginLeft: 'auto',
              background: 'linear-gradient(135deg, #1565c0, #6a1b9a)',
              color: '#fff', border: 'none', borderRadius: 10,
              padding: '8px 20px', cursor: 'pointer', fontSize: 14,
              fontWeight: 700, transition: 'opacity 0.2s',
            }}>+ Add</button>
          </div>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
          {['all', 'active', 'done'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? 'rgba(255,255,255,0.1)' : 'transparent',
              color: filter === f ? '#e0e0e0' : '#607080',
              border: '1px solid ' + (filter === f ? 'rgba(255,255,255,0.2)' : 'transparent'),
              borderRadius: 8, padding: '6px 16px', cursor: 'pointer',
              fontSize: 13, fontFamily: 'inherit', textTransform: 'capitalize',
              transition: 'all 0.2s',
            }}>{f} {f === 'all' ? `(${tasks.length})` : f === 'active' ? `(${tasks.filter(t=>!t.done).length})` : `(${done})`}</button>
          ))}
        </div>

        {/* Task list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 40, color: '#607080', fontSize: 14 }}>
              {filter === 'done' ? '🎯 No completed tasks yet' : '🌟 No tasks here — add one above!'}
            </div>
          )}
          {filtered.map(task => {
            const col = CAT_COLORS[task.category]
            return (
              <div key={task.id} style={{
                background: task.done ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${task.done ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: 12, padding: '14px 16px',
                display: 'flex', alignItems: 'center', gap: 12,
                transition: 'all 0.2s', opacity: task.done ? 0.6 : 1,
              }}>
                {/* Checkbox */}
                <button onClick={() => toggle(task.id)} style={{
                  width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                  background: task.done ? 'linear-gradient(135deg, #1565c0, #6a1b9a)' : 'transparent',
                  border: `2px solid ${task.done ? '#4fc3f7' : '#607080'}`,
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, color: '#fff', transition: 'all 0.2s',
                }}>{task.done ? '✓' : ''}</button>

                {/* Text */}
                <span style={{
                  flex: 1, fontSize: 14, lineHeight: 1.4,
                  textDecoration: task.done ? 'line-through' : 'none',
                  color: task.done ? '#607080' : '#e0e0e0',
                }}>{task.text}</span>

                {/* Category badge */}
                <span style={{
                  background: col.bg, color: col.text,
                  border: `1px solid ${col.accent}40`,
                  borderRadius: 6, padding: '2px 8px', fontSize: 11, fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}>{task.category}</span>

                {/* Priority dot */}
                <span style={{ fontSize: 10 }}>
                  {task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'}
                </span>

                {/* Delete */}
                <button onClick={() => remove(task.id)} style={{
                  background: 'transparent', border: 'none', color: '#607080',
                  cursor: 'pointer', fontSize: 16, padding: '0 4px',
                  transition: 'color 0.2s', lineHeight: 1,
                }}>×</button>
              </div>
            )
          })}
        </div>

        {/* Footer hint */}
        <div style={{ textAlign: 'center', marginTop: 40, fontSize: 12, color: '#2a3a4a' }}>
          Built with React + Vite • Edit <code style={{ color: '#3a5a6a' }}>src/App.jsx</code> to customize
        </div>
      </div>
    </div>
  )
}
