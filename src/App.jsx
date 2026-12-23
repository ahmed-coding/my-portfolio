import { useState } from 'react'
import { email, experience, name, networks, phone, questions, resume, role, skills, telegram, whatsapp } from './data/profile.js'
import { projects } from './data/projects.js'
import { getPage } from './routes.js'
import Navigation from './components/Navigation.jsx'
import { Icon, Stack } from './components/Graphics.jsx'
import { CaseStudy, Gallery } from './components/Projects.jsx'

function SocialLinks() {
  return (
    <div className="social">
      {networks.map(({ icon, label, href }) =>
        <a key={icon} href={href} aria-label={label} title={label}><Icon name={icon} size={icon === 'telegram' ? 19 : 22} /></a>
      )}
    </div>
  )
}

function Hero({ page: { base, ar, t } }) {
  return (
    <section className="hero wrap" aria-labelledby="name">
      <div className="intro">
        <div className="available"><i />{t(['Available for work', 'متاح للعمل'])}</div>
        <h1 id="name">{ar ? 'أحمد محب' : 'Ahmed M.'}{' '}<span>{ar ? 'حمزه' : 'Hamzah'}.</span></h1>
        <p className="role">{t(role)}</p>
        <p className="bio">
          {ar ? <>مؤسس <a href="#experience">حمزاوي سوفت</a> في صنعاء. منذ أكثر من خمس سنوات أصمّم منصات ERP وأنظمة الأعمال والخدمات المصغّرة، وأبني واجهات Python وDjango ووكلاء ذكاء اصطناعي.</>
            : <>Founder of <a href="#experience">Hamzawi Soft</a> in Sana’a, Yemen. I have 5+ years designing ERP, business platforms and microservices, from Python and Django APIs to governed AI agents.</>}
        </p>
        <div className="cta">
          <a className="btn primary" href="#projects">{t(['View projects', 'استكشف أعمالي'])}<Icon name="down" size={18} /></a>
          <a className="btn" href={base + resume} download>{t(['Download CV', 'السيرة الذاتية'])}<Icon name="download" size={18} /></a>
        </div>
        <SocialLinks />
      </div>
      <Stack base={base} />
    </section>
  )
}

function Background({ page: { t } }) {
  return (
    <>
      <section className="section wrap experience" id="experience">
        <div>
          <h2>{t(['Experience', 'الخبرة المهنية'])}<span>.</span></h2>
          <p className="location"><Icon name="pin" size={16} />{t(['Sana’a, Yemen', 'صنعاء، اليمن'])}</p>
          <dl className="impact">
            <div><dt>{t(['Users across freelance projects', 'مستخدم لمشاريعي المستقلة'])}</dt><dd dir="ltr">10,000+</dd></div>
            <div><dt>{t(['REST endpoints at NQ7', 'واجهة REST في مجموعة NQ7'])}</dt><dd dir="ltr">40+</dd></div>
          </dl>
        </div>
        <div className="timeline">
          {experience.map(job => (
            <article key={job.company[0]}>
              <div className="when"><h3>{t(job.company)}</h3><span>{t(job.period)}</span></div>
              <strong>{t(job.title)}</strong>
              <p>{t(job.detail)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section wrap" id="skills">
        <h2>{t(['Skills & tools', 'المهارات والأدوات'])}<span>.</span></h2>
        <div className="skills">
          {skills.map(group => <article key={group.icon}>
            <Icon name={group.icon} size={26} />
            <h3>{t(group.name)}</h3>
            <p dir="auto">{t(group.tools)}</p>
          </article>)}
        </div>
        <div className="education">
          <strong>{t(['BSc in Management Information Systems', 'بكالوريوس نظم معلومات إدارية'])}</strong>
          <span>{t(['UAE International University · 2024', 'الجامعة الإماراتية الدولية · ٢٠٢٤'])}</span>
          <span>{t(['Arabic · Native / English · Professional', 'العربية · اللغة الأم / الإنجليزية · مستوى مهني'])}</span>
        </div>
      </section>
    </>
  )
}

function Questions({ page: { t, home } }) {
  return (
    <section className="section wrap questions" id="questions">
      <h2>{t(['Working with me', 'العمل معي'])}<span>.</span></h2>
      <div>
        {questions.map(({ question, answer, project }) => {
          const item = projects.find(p => p.slug === project)
          return (
            <details key={question[0]}>
              <summary>{t(question)}<Icon name="plus" /></summary>
              <p>{t(answer)}</p>
              <a href={item ? `${home}projects/${item.slug}/` : '#contact'}>
                {item ? t(item.name) : t(['Get in touch', 'تواصل معي'])}<Icon name="arrow" size={16} />
              </a>
            </details>
          )
        })}
      </div>
    </section>
  )
}

function CopyEmail({ t }) {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus(''), 2500)
  }
  const label = t(['Copy email address', 'نسخ البريد الإلكتروني'])
  return (
    <button className="copy" onClick={copy} aria-label={label} title={label}>
      <Icon name={status === 'copied' ? 'check' : 'copy'} size={18} />
      <span role="status">{status === 'copied' ? t(['Copied', 'تم النسخ']) : status && t(['Select the email to copy it', 'حدّد البريد لنسخه'])}</span>
    </button>
  )
}

function Contact({ page: { t, base } }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact">
          <div>
            <h2>{t(['Let’s work together', 'لنعمل معًا'])}<span>.</span></h2>
            <p>{t(['Have a project or a role in mind? Tell me about it.', 'لديك فكرة مشروع أو فرصة عمل؟ حدّثني عنها.'])}</p>
            <div className="messaging">
              <a className="btn primary" href={whatsapp}><Icon name="whatsapp" size={22} />{t(['WhatsApp', 'واتساب'])}</a>
              <a className="btn" href={telegram}><Icon name="telegram" size={19} />{t(['Telegram', 'تليجرام'])}</a>
            </div>
          </div>
          <div>
            <div className="email-line">
              <a href={`mailto:${email}`} className="email"><bdi>{email}</bdi></a>
              <CopyEmail t={t} />
            </div>
            <a className="phone" href={`tel:${phone.replaceAll(' ', '')}`} dir="ltr">{phone}</a>
          </div>
        </div>
        <div className="bottom">
          <span>© 2026 {t(name)}</span>
          <SocialLinks />
          <a href={base + resume} download>{t(['Download CV', 'تحميل السيرة'])}<Icon name="download" size={16} /></a>
          <a href="#home" aria-label={t(['Back to top', 'العودة للأعلى'])}><Icon name="up" /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App({ path }) {
  const page = getPage(path)
  return (
    <>
      <a className="skip" href="#main">{page.t(['Skip to content', 'انتقل إلى المحتوى'])}</a>
      <div id="home" />
      <Navigation page={page} />
      <main id="main" tabIndex={-1}>
        {page.project ? <CaseStudy page={page} /> : <>
          <Hero page={page} />
          <Gallery page={page} />
          <Background page={page} />
          <Questions page={page} />
        </>}
      </main>
      <Contact page={page} />
    </>
  )
}
