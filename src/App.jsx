import { email, experience, github, linkedin, name, phone, resume, role, skills } from './data/profile.js'
import { getPage } from './routes.js'
import Navigation from './components/Navigation.jsx'
import { Icon, Stack } from './components/Graphics.jsx'
import { CaseStudy, Gallery } from './components/Projects.jsx'

function SocialLinks() {
  return (
    <div className="social">
      <a href={github} aria-label="GitHub"><Icon name="github" size={22} /></a>
      <a href={linkedin} aria-label="LinkedIn"><Icon name="linkedin" size={20} /></a>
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
          {ar ? <>مؤسس <a href="#experience">حمزاوي سوفت</a>. بخبرة تتجاوز خمس سنوات في تطوير البرمجيات، أبني أنظمة الأعمال ووكلاء الذكاء الاصطناعي.</>
            : <>Founder of <a href="#experience">Hamzawi Soft</a> with 5+ years in software engineering. I build APIs, AI agents, and business systems.</>}
        </p>
        <div className="cta">
          <a className="btn primary" href="#projects">{t(['View projects', 'استكشف أعمالي'])}<Icon name="down" size={18} /></a>
          <a className="btn" href={base + resume} download>{t(['Download CV', 'السيرة الذاتية'])}<Icon name="download" size={18} /></a>
          <SocialLinks />
        </div>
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

function Contact({ page: { t, base } }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact">
          <div>
            <h2>{t(['Let’s work together', 'لنعمل معًا'])}<span>.</span></h2>
            <p>{t(['Tell me what you’re building and where you need help.', 'حدّثني عن مشروعك وما تحتاجه من خبرة.'])}</p>
          </div>
          <div>
            <a href={`mailto:${email}`} className="email"><bdi>{email}</bdi><Icon name="arrow" /></a>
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
      <main id="main">
        {page.project ? <CaseStudy page={page} /> : <>
          <Hero page={page} />
          <Gallery page={page} />
          <Background page={page} />
        </>}
      </main>
      <Contact page={page} />
    </>
  )
}
