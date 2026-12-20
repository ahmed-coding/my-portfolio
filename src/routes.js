import { projects } from './data/projects.js'

export function route(lang, project) {
  return (lang === 'ar' ? 'ar/' : '') + (project ? `projects/${project.slug}/` : '')
}

export function getPage(path) {
  const lang = path.startsWith('ar/') ? 'ar' : 'en'
  const project = projects.find(item => route(lang, item) === path)
  const ar = lang === 'ar'
  const base = '../'.repeat(path.split('/').length - 1) || './'
  return {
    ar, lang, project, base, path,
    home: base + route(lang),
    alternate: base + route(ar ? 'en' : 'ar', project),
    t: pair => typeof pair === 'string' ? pair : pair[ar ? 1 : 0],
  }
}

export function activity(dates, lang) {
  const formatter = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-YE' : 'en', {
    month: 'short', year: 'numeric', timeZone: 'UTC',
  })
  return dates.map(value => formatter.format(new Date(`${value}-01T00:00:00Z`))).join(' – ')
}
