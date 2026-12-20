import { useEffect, useRef, useState } from 'react'
import { name } from '../data/profile.js'
import { Mark, Icon } from './Graphics.jsx'

const sections = {
  home: ['Home', 'الرئيسية'],
  projects: ['Projects', 'المشاريع'],
  experience: ['Experience', 'الخبرة'],
  skills: ['Skills', 'المهارات'],
  questions: ['FAQ', 'الأسئلة'],
}

export default function Navigation({ page }) {
  const { ar, alternate, project, home, t } = page
  const [active, setActive] = useState(project ? 'projects' : 'home')
  const [open, setOpen] = useState(false)
  const [fragment, setFragment] = useState('')
  const toggle = useRef(null)
  const link = id => `${project ? home : ''}#${id}`

  useEffect(() => {
    function update() {
      if (project) return
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const id = atEnd && location.hash === '#contact' ? 'contact' : Object.keys(sections).reverse()
        .find(key => document.getElementById(key).getBoundingClientRect().top < 155)
      setActive(id || 'home')
      setFragment(id && id !== 'home' ? '#' + id : '')
    }
    function escape(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', escape)
    }
  }, [project, open])

  return (
    <header onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap bar" onClick={e => { if (e.target.closest('a')) setOpen(false) }}>
        <a href={link('home')} className="brand"><Mark />{t(name)}</a>
        <div className="actions">
          <a className="language" href={alternate + fragment} lang={ar ? 'en' : 'ar'}>
            <Icon name="globe" size={17} />{ar ? 'English' : 'العربية'}
          </a>
          <a className="btn small" href={link('contact')}>{t(['Let’s talk', 'تواصل معي'])}<Icon name="arrow" size={17} /></a>
          <button className="menu" aria-expanded={open} aria-controls="navigation" ref={toggle}
            aria-label={t(['Navigation menu', 'قائمة التنقل'])} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
        <nav id="navigation" className={open ? 'open' : ''}>
          {Object.entries(sections).map(([id, text]) => (
            <a key={id} href={link(id)} aria-current={active === id ? 'location' : undefined}>{t(text)}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
