// Pulls live profile numbers into data/stats.json. Needs GITHUB_TOKEN (the Action provides it).
import { writeFileSync, mkdirSync } from 'node:fs'

const login = process.env.LOGIN || 'pxnz3r'
const token = process.env.GITHUB_TOKEN
if (!token) { console.error('GITHUB_TOKEN missing'); process.exit(1) }

const q = `query($l:String!){user(login:$l){
  createdAt followers{totalCount}
  contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount date}}}}
  repositories(ownerAffiliations:OWNER,isFork:false,first:100,orderBy:{field:PUSHED_AT,direction:DESC}){
    totalCount nodes{name description stargazerCount primaryLanguage{name} pushedAt}}
}}`
const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'readme-build' },
  body: JSON.stringify({ query: q, variables: { l: login } }),
})
const { data, errors } = await res.json()
if (errors) { console.error(errors); process.exit(1) }
const u = data.user
const cal = u.contributionsCollection.contributionCalendar
const repos = u.repositories.nodes
const stats = {
  login,
  since: u.createdAt.slice(0, 4),
  followers: u.followers.totalCount,
  repos: u.repositories.totalCount,
  stars: repos.reduce((a, r) => a + r.stargazerCount, 0),
  contributions: cal.totalContributions,
  // last 26 weeks, for the wall calendar in the hero
  weeks: cal.weeks.slice(-26).map((w) => w.contributionDays.map((d) => d.contributionCount)),
  lastPush: repos[0] ? { name: repos[0].name, at: repos[0].pushedAt } : null,
  repoInfo: Object.fromEntries(repos.map((r) => [r.name, { d: r.description || '', s: r.stargazerCount, l: r.primaryLanguage?.name || '' }])),
  updated: new Date().toISOString().slice(0, 10),
}
mkdirSync(new URL('../data/', import.meta.url), { recursive: true })
writeFileSync(new URL('../data/stats.json', import.meta.url), JSON.stringify(stats, null, 1))
console.log(`ok: ${stats.repos} repos, ${stats.stars} stars, ${stats.contributions} contributions`)
