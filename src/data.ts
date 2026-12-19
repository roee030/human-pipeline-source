import type { AccentKey } from './theme'

export type RoleId =
  | 'business'
  | 'pm'
  | 'pgm'
  | 'architect'
  | 'gl'
  | 'tl'
  | 'dev'
  | 'ux'
  | 'qa'
  | 'devops'

export type AvatarKind = RoleId | 'users'

export interface Role {
  id: RoleId
  name: string
  short: string
  tag: string
  accent: AccentKey
  plain: string
  resp: string
  handoff: string
}

export const ROLES: Record<RoleId, Role> = {
  business: {
    id: 'business',
    name: 'Business / Stakeholders',
    short: 'Business',
    tag: 'WHY',
    accent: 'amber',
    plain: 'They decide what the company needs to grow and keep customers happy.',
    resp: 'Set business goals and explain why a problem is worth solving right now.',
    handoff: 'A business goal, like “cut support calls by 40%”.',
  },
  pm: {
    id: 'pm',
    name: 'Product Manager (PM)',
    short: 'PM',
    tag: 'WHAT',
    accent: 'blue',
    plain: 'The person who figures out what users need and decides what to build.',
    resp: 'Write the PRD: the problem, the user, and what “done” looks like.',
    handoff: 'A Product Requirements Doc (PRD) with clear user stories.',
  },
  pgm: {
    id: 'pgm',
    name: 'Project Manager (PgM)',
    short: 'Project Mgr',
    tag: 'WHEN',
    accent: 'cyan',
    plain: 'The planner who keeps several teams moving toward the same date.',
    resp: 'Track timeline, dependencies and risks across all the teams involved.',
    handoff: 'A schedule with milestones and who needs to sync with whom.',
  },
  architect: {
    id: 'architect',
    name: 'System Architect',
    short: 'Architect',
    tag: 'BIG-PICTURE HOW',
    accent: 'emerald',
    plain: 'The person who decides how the big technical pieces fit together.',
    resp: 'Design the high-level system (HLD): services, data flow, security.',
    handoff: 'A High-Level Design (HLD) that every team can build from.',
  },
  gl: {
    id: 'gl',
    name: 'Group Lead',
    short: 'Group Lead',
    tag: 'PEOPLE & CAPACITY',
    accent: 'slate',
    plain: 'A manager of several teams who decides who works on what, and when.',
    resp: 'Allocate people and sprints across teams and clear the big blockers.',
    handoff: 'Team capacity and priorities for the coming sprint.',
  },
  tl: {
    id: 'tl',
    name: 'Team Lead',
    short: 'Team Lead',
    tag: 'DAY-TO-DAY HOW',
    accent: 'slate',
    plain: 'Your daily technical guide, the one who turns the plan into small tasks.',
    resp: 'Break the design into Jira tickets (LLD), review PRs and unblock the squad.',
    handoff: 'Clear Jira tickets with edge cases and acceptance criteria.',
  },
  dev: {
    id: 'dev',
    name: 'Developers',
    short: 'Developers',
    tag: 'BUILD',
    accent: 'blue',
    plain: 'The people who write the code that makes the feature real.',
    resp: 'Implement tickets, write tests and open pull requests.',
    handoff: 'Reviewed, merged code that is ready for QA.',
  },
  ux: {
    id: 'ux',
    name: 'UX / UI Designers',
    short: 'UX / UI',
    tag: 'DESIGN',
    accent: 'rose',
    plain: 'They design how it looks and feels, so users never feel lost.',
    resp: 'Create flows and screens, then check the build matches the design.',
    handoff: 'Figma designs and specs that developers can follow.',
  },
  qa: {
    id: 'qa',
    name: 'QA Engineers',
    short: 'QA',
    tag: 'VERIFY',
    accent: 'emerald',
    plain: 'They try to break the feature before real users ever can.',
    resp: 'Write test plans, hunt for edge cases and verify every fix.',
    handoff: 'A tested build, with the bugs found already fixed.',
  },
  devops: {
    id: 'devops',
    name: 'DevOps / SRE',
    short: 'DevOps',
    tag: 'SHIP & RUN',
    accent: 'cyan',
    plain: 'They get the code safely to production and keep it running.',
    resp: 'Own CI/CD pipelines, feature flags, monitoring and alerts.',
    handoff: 'A monitored, gradual rollout to real users.',
  },
}

export const roleName = (k: AvatarKind) => (k === 'users' ? 'Real Users' : ROLES[k].short)

/* ---------------- Funnel ---------------- */

export interface Stage {
  id: string
  n: number
  title: string
  owner: RoleId
  ownerLabel: string
  example: string
  accent: AccentKey
  why: string
  looks: string
}

export const STAGES: Stage[] = [
  {
    id: 'goal',
    n: 1,
    title: 'Business Goal',
    owner: 'business',
    ownerLabel: 'Business',
    example: 'Reduce support calls by 40%',
    accent: 'amber',
    why: 'Everything starts with a problem and a target number. Without it, teams build features nobody asked for.',
    looks: 'One sentence, one metric. Big and a little fuzzy.',
  },
  {
    id: 'prd',
    n: 2,
    title: 'Product PRD',
    owner: 'pm',
    ownerLabel: 'Product Manager',
    example: 'One-tap card freeze screen',
    accent: 'blue',
    why: 'It turns a business wish into something a user can actually do on a screen.',
    looks: 'User stories, scope, and what “done” means.',
  },
  {
    id: 'hld',
    n: 3,
    title: 'System HLD',
    owner: 'architect',
    ownerLabel: 'Architect',
    example: 'API Gateway + Kafka event',
    accent: 'cyan',
    why: 'Decides how the systems connect before anyone writes code, so teams don’t build pieces that don’t fit.',
    looks: 'Boxes and arrows: services, data flow, security.',
  },
  {
    id: 'lld',
    n: 4,
    title: 'Team LLD & Jira',
    owner: 'tl',
    ownerLabel: 'Team Lead',
    example: '5 sprint tasks + edge cases',
    accent: 'emerald',
    why: 'Breaks the design into small tasks, with the tricky edge cases written down, so each dev knows exactly what to build.',
    looks: 'Small Jira tickets with acceptance criteria.',
  },
  {
    id: 'live',
    n: 5,
    title: 'Live Feature',
    owner: 'devops',
    ownerLabel: 'Devs, QA & DevOps',
    example: 'Tested, flagged & monitored',
    accent: 'rose',
    why: 'Code only counts when real users can use it safely and the team can see how it is doing.',
    looks: 'Behind a feature flag, with dashboards and alerts.',
  },
]

/* ---------------- Walkthrough ---------------- */

export interface Step {
  n: number
  from: AvatarKind[]
  to: AvatarKind[]
  quote: string
  accent: AccentKey
}

export const STEPS: Step[] = [
  {
    n: 1,
    from: ['business'],
    to: ['pm'],
    quote: 'Lost-card support calls have a 20-min wait. We need self-service freeze.',
    accent: 'amber',
  },
  {
    n: 2,
    from: ['pm'],
    to: ['pgm', 'architect'],
    quote: 'PRD ready: tap Freeze on home screen + FaceID. Can we ship in Q2?',
    accent: 'blue',
  },
  {
    n: 3,
    from: ['pgm'],
    to: ['gl'],
    quote: '3-week window: Mobile, Backend & Security must align by Week 2.',
    accent: 'cyan',
  },
  {
    n: 4,
    from: ['architect'],
    to: ['tl'],
    quote: 'HLD ready: Mobile → Card Service → CardFrozen Kafka event.',
    accent: 'emerald',
  },
  {
    n: 5,
    from: ['gl'],
    to: ['tl'],
    quote: 'Allocating 2 BE + 2 Mobile devs in Sprint 14. Defer extra animations to Sprint 15.',
    accent: 'slate',
  },
  {
    n: 6,
    from: ['tl'],
    to: ['ux', 'dev', 'qa'],
    quote: 'Split into 5 Jira tickets. Watch double-tap idempotency. PRs by Wednesday.',
    accent: 'blue',
  },
  {
    n: 7,
    from: ['dev', 'qa', 'devops'],
    to: ['users'],
    quote: 'Feature flag active, zero errors, support calls dropping!',
    accent: 'emerald',
  },
]

/* ---------------- Methodologies ---------------- */

export interface Method {
  id: 'scrum' | 'dual' | 'design' | 'cicd'
  title: string
  accent: AccentKey
  bullets: string[]
}

export const METHODS: Method[] = [
  {
    id: 'scrum',
    title: 'Scrum & 2-Week Sprints',
    accent: 'blue',
    bullets: [
      'Work moves across the board: To Do → In Progress → Review → Done.',
      'A 15-minute Daily Standup keeps everyone unblocked.',
    ],
  },
  {
    id: 'dual',
    title: 'Dual-Track Agile',
    accent: 'emerald',
    bullets: [
      'PM and UX design Sprint N+2 while devs build Sprint N.',
      'Developers always have clear, ready tickets waiting.',
    ],
  },
  {
    id: 'design',
    title: 'Design Before Code',
    accent: 'cyan',
    bullets: [
      'HLD → LLD → Code: plan the shape first, then build.',
      'Every change gets a Pull Request review before it merges.',
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & Feature Flags',
    accent: 'amber',
    bullets: [
      'Automated tests run on every push, no manual checking.',
      'Roll out gradually (5% → 100%) and flip the flag off if it breaks.',
    ],
  },
]

/* ---------------- Survival guide ---------------- */

export interface Scenario {
  id: 'ticket' | 'api' | 'stuck' | 'prod'
  problem: string
  talkTo: RoleId[]
  line: string
  accent: AccentKey
  hint: string
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'ticket',
    problem: 'The Jira ticket doesn’t make sense',
    talkTo: ['tl', 'pm'],
    line: 'Team Lead + PM',
    accent: 'blue',
    hint: 'Ask what the user needs, not just what to type.',
  },
  {
    id: 'api',
    problem: 'Another team’s API isn’t ready',
    talkTo: ['tl', 'architect', 'pgm'],
    line: 'Team Lead + Architect / PgM',
    accent: 'cyan',
    hint: 'Raise it early. Dependencies are their job to track.',
  },
  {
    id: 'stuck',
    problem: 'I’m stuck on code or waiting on a PR',
    talkTo: ['tl', 'dev'],
    line: 'Team Lead / Senior Dev',
    accent: 'emerald',
    hint: 'Try for 30 minutes, then ask. Also a senior dev.',
  },
  {
    id: 'prod',
    problem: 'Something broke in production',
    talkTo: ['tl', 'devops'],
    line: 'Team Lead + DevOps / SRE',
    accent: 'rose',
    hint: 'Tell them first, fix second. Flip the flag off.',
  },
]
