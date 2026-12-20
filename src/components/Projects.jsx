import { useState } from 'react'
import { categories, projects, repoUrl } from '../data/projects.js'
import { activity } from '../routes.js'
import { Icon } from './Graphics.jsx'

export function Cover({ item, base, priority }) {
  return (
    <div className="cover">
      <img alt="" src={`${base}work/${priority ? '' : 'thumbs/'}${item.slug}.webp`} width="1080" height="720"
        loading={priority ? 'eager' : 'lazy'} decoding="async" />
    </div>
  )
}

export function Gallery({ page }) {
  const { t, base, home } = page
  const [category, setCategory] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const items = projects.filter(item => category === 'all' || category === item.category)
  const initial = 6
  const more = items.length > initial
  return (
    <section id="projects" className="section wrap">
      <div className="gallery-heading">
        <h2>{t(['Selected projects', 'مختارات من أعمالي'])}<span>.</span></h2>
        <div className="filters" role="group" aria-label={t(['Filter projects', 'تصفية المشاريع'])}>
          {Object.entries(categories).map(([key, label]) => (
            <button key={key} aria-pressed={category === key} onClick={() => {
              setCategory(key)
              setExpanded(false)
            }}>{t(label)}</button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{t([`${items.length} projects`, `المشاريع: ${items.length}`])}</p>
      <div className={`gallery ${expanded ? '' : 'collapsed'}`} id="gallery">
        {items.map((item, i) => (
          <a className={`card ${i >= initial ? 'additional' : ''}`} href={`${home}projects/${item.slug}/`} key={item.slug}>
            <Cover item={item} base={base} />
            <div className="card-content">
              <div className="meta">{t(categories[item.category])}
                {item.dates && <><i />{item.dates.at(-1).slice(0, 4)}</>}
              </div>
              <h3>{t(item.name)}<Icon name="arrow" /></h3>
              <p>{t(item.summary)}</p>
              <div className="card-tools" dir="ltr">{item.stack.slice(0, 3).join('  /  ')}</div>
            </div>
          </a>
        ))}
      </div>
      {more && (
        <button className="btn more" aria-controls="gallery" aria-expanded={expanded}
          onClick={() => {
            setExpanded(!expanded)
            if (expanded) document.getElementById('projects').scrollIntoView()
          }}>
          {expanded ? t(['Show fewer projects', 'عرض أقل']) : t([`View all ${items.length} projects`, `عرض كل المشاريع (${items.length})`])}
          <Icon name={expanded ? 'minus' : 'plus'} size={18} />
        </button>
      )}
    </section>
  )
}

export function CaseStudy({ page }) {
  const { project, t, home, lang, base } = page
  const group = projects.filter(item => item.category === project.category)
  const related = group[(group.indexOf(project) + 1) % group.length]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const credit = project.collaboration ? ['Team project', 'مشروع جماعي']
    : project.repos ? ['Public code', 'كود متاح'] : ['Private work', 'عمل خاص']
  return (
    <article className="case wrap">
      <a className="back" href={`${home}#projects`}><Icon name="right" size={17} />{t(['All projects', 'جميع المشاريع'])}</a>
      <div className="case-lead">
        <div>
          <p className="meta">{t(categories[project.category])}<i />{t(credit)}</p>
          <h1>{t(project.name)}<span>.</span></h1>
          <p>{t(project.summary)}</p>
          {project.dates && <p className="dates" suppressHydrationWarning>
            {t(['GitHub activity', 'نشاط GitHub'])}: {activity(project.dates, lang)}
          </p>}
        </div>
        <figure>
          <Cover item={project} base={base} priority />
          <figcaption>{t(['Project illustration', 'تصوّر توضيحي للمشروع'])}</figcaption>
        </figure>
      </div>
      <div className="case-detail">
        <div>
          <h2>{t(['The challenge', 'التحدي'])}</h2>
          <p>{t(project.problem)}</p>
          <h2>{t(['My approach', 'طريقة العمل'])}</h2>
          {project.work.map(line => <p key={line[0]}>{t(line)}</p>)}
        </div>
        <aside>
          <h3>{t(['Technologies', 'التقنيات'])}</h3>
          <ul>{project.stack.map(tool => <li dir="ltr" key={tool}>{tool}</li>)}</ul>
          {project.repos && <>
            <h3>{t(['Code on GitHub', 'الكود على GitHub'])}</h3>
            {project.repos.map(repo => <a key={repo} href={repoUrl(repo)}><Icon name="github" size={17} /><bdi>{repo}</bdi><Icon name="arrow" size={15} /></a>)}
          </>}
          {related !== next && related !== project && <>
            <h3>{t(['Related project', 'مشروع ذو صلة'])}</h3>
            <a href={`${home}projects/${related.slug}/`}>{t(related.name)}<Icon name="arrow" size={16} /></a>
          </>}
        </aside>
      </div>
      <a className="next" href={`${home}projects/${next.slug}/`}>
        <span>{t(['Next project', 'المشروع التالي'])}</span>
        <strong>{t(next.name)}<Icon name="right" size={26} /></strong>
      </a>
    </article>
  )
}
