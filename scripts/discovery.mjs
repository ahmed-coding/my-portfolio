import { mkdir, writeFile } from 'node:fs/promises'
import { description, email, experience, name, networks, questions, resume, role, site, skills } from '../src/data/profile.js'
import { projects, repoUrl } from '../src/data/projects.js'
import { activity, getPage, route } from '../src/routes.js'

const link = (title, href) => `[${title}](${href})`
const list = items => items.map(s => `- ${s}`).join('\n')
const markdownURL = (lang, project) => site + route(lang, project) + 'index.md'

function markdown({ project, path, lang, t }) {
  const lines = [`# ${t(project?.name ?? name)}`, link(t(['Original page', 'الصفحة الأصلية']), site + path)]
  if (project) {
    const credit = project.collaboration ? ['Team contributor', 'مساهم ضمن فريق']
      : project.repos ? ['Public code', 'كود متاح'] : ['Private work', 'عمل خاص']
    lines.push(
      t(project.summary), `${t(name)} · ${t(credit)}`,
      `${t(['GitHub activity', 'نشاط GitHub'])}: ${activity(project.dates, lang)}`,
      `## ${t(['The challenge', 'التحدي'])}`, t(project.problem),
      `## ${t(['My approach', 'طريقة العمل'])}`, ...project.work.map(t),
      `## ${t(['Technologies', 'التقنيات'])}`, project.stack.join(' · '),
    )
    if (project.repos) lines.push('## GitHub', list(project.repos.map(repo => link(repo, repoUrl(repo)))))
  } else {
    lines.push(t(role), t(description), `## ${t(['Experience', 'الخبرة'])}`)
    for (const job of experience) {
      lines.push(`### ${t(job.company)} · ${t(job.title)}`, t(job.period), t(job.detail))
    }
    lines.push(`## ${t(['Skills', 'المهارات'])}`, list(skills.map(s => `${t(s.name)}: ${t(s.tools)}`)),
      `## ${t(['Projects', 'المشاريع'])}`, list(projects.map(p => link(t(p.name), markdownURL(lang, p)))),
      `## ${t(['Working with me', 'العمل معي'])}`)
    for (const q of questions) lines.push(`### ${t(q.question)}`, t(q.answer))
  }
  lines.push(`## ${t(['Contact', 'التواصل'])}`, list([
    link(t(name), site + route(lang)), link(t(['Résumé (PDF)', 'السيرة الذاتية (PDF)']), site + resume),
    link(email, `mailto:${email}`), ...networks.map(n => link(n.label, n.href)),
  ]))
  return lines.join('\n\n') + '\n'
}

export async function writeDiscovery(pages) {
  const docs = pages.map(page => ({ ...page, body: markdown(page) }))
  const index = [
    '# Ahmed Moheb Hamzah | أحمد محب حمزه',
    `> ${role[0]}. ${description[0]}`,
    '## Profile',
    list(['en', 'ar'].map(lang => {
      const { t } = getPage(route(lang))
      return link(t(name), markdownURL(lang)) + ': ' + t(role)
    })),
    ...['en', 'ar'].flatMap(lang => {
      const { t } = getPage(route(lang))
      return [`## ${t(['Project case studies', 'دراسات المشاريع'])}`,
        list(projects.map(p => `${link(t(p.name), markdownURL(lang, p))}: ${t(p.summary)}`))]
    }),
    '## Optional',
    list([link('Full portfolio in English and Arabic', site + 'llms-full.txt'), link('Résumé (PDF)', site + resume)]),
  ]
  await Promise.all(docs.map(doc => writeFile(`dist/${doc.path}index.md`, doc.body)))
  await writeFile('dist/llms.txt', index.join('\n\n') + '\n')
  await writeFile('dist/llms-full.txt', docs.map(doc => doc.body).join('\n---\n\n'))

  // Point discovery clients to the actual read-only JSON-LD catalog published by this site.
  await mkdir('dist/.well-known', { recursive: true })
  await writeFile('dist/.well-known/ard.json', JSON.stringify({
    entries: [{
      identifier: `urn:air:${new URL(site).hostname}:portfolio:projects`,
      displayName: 'Ahmed Moheb Hamzah — Engineering portfolio',
      type: 'application/ld+json',
      url: site + 'portfolio.jsonld',
      representativeQueries: [
        'Which Django and AI projects has Ahmed Moheb Hamzah worked on?',
        'What was Ahmed’s role in Fashion Commerce?',
        'ما خبرة أحمد محب حمزه في تطوير أنظمة الأعمال؟',
      ],
    }],
  }, null, 2) + '\n')
}
