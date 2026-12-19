import type { AccentKey } from './theme'

export type RoleId =
  | 'business'
  | 'cs'
  | 'vp'
  | 'director'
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
  cs: {
    id: 'cs',
    name: 'Customer-facing teams',
    short: 'Sales / Support / CS',
    tag: 'CUSTOMER VOICE',
    accent: 'amber',
    plain: 'The people who talk to customers every day, so they hear problems first.',
    resp: 'Collect requests and complaints, with real examples of the customer impact.',
    handoff: 'A customer request with context: who asked, how often, how painful.',
  },
  vp: {
    id: 'vp',
    name: 'VP R&D',
    short: 'VP R&D',
    tag: 'BETS & BUDGET',
    accent: 'slate',
    plain: 'The executive who runs all of R&D and picks the big bets engineering makes this year.',
    resp: 'Set R&D priorities, budget and headcount together with the executive team.',
    handoff: 'A yearly plan: the few big bets engineering will focus on.',
  },
  director: {
    id: 'director',
    name: 'Director of Engineering',
    short: 'Director',
    tag: 'ROADMAP',
    accent: 'slate',
    plain: 'Turns the VP’s big bets into a quarter-by-quarter plan for several groups.',
    resp: 'Define the roadmap and OKRs, and decide which group owns what.',
    handoff: 'Quarterly goals (OKRs) and which groups own them.',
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
    tag: 'CAPACITY',
    accent: 'slate',
    plain: 'A manager of several teams who decides who works on what, and when.',
    resp: 'Allocate people and sprints across teams and clear the big blockers.',
    handoff: 'Team capacity and priorities for the coming sprint.',
  },
  tl: {
    id: 'tl',
    name: 'Team Lead',
    short: 'Team Lead',
    tag: 'DAILY HOW',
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
    plain: 'They design how it looks and feels, so users never feel lost, and stay with the feature until it ships.',
    resp: 'Research users, design flows and screens, then check the build matches the design.',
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
    hint: 'Ask what the user needs, not just what to type. Next slide: exact steps.',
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


/* ---------------- Strategy -> sprint cascade ---------------- */

export interface Level {
  id: string
  who: AvatarKind
  title: string
  horizon: string
  question: string
  becomes: string
  example: string
  accent: AccentKey
}

export const CASCADE: Level[] = [
  {
    id: 'company',
    who: 'business',
    title: 'Company & Business',
    horizon: 'This year',
    question: 'Where do we win? Grow revenue, keep customers, cut costs.',
    becomes: 'A company goal',
    example: 'Keep customers happy while cutting support costs',
    accent: 'amber',
  },
  {
    id: 'vp',
    who: 'vp',
    title: 'VP R&D',
    horizon: 'This year',
    question: 'Which 3–4 big bets does engineering make, and with what budget and people?',
    becomes: 'A yearly R&D plan',
    example: 'Bet #2: self-service banking in the app',
    accent: 'blue',
  },
  {
    id: 'director',
    who: 'director',
    title: 'Director of Engineering',
    horizon: 'This quarter',
    question: 'Which groups work on which bet, and what is the measurable goal?',
    becomes: 'A quarterly roadmap and OKRs',
    example: 'Q2 OKR: cut support calls by 40%. Owners: Mobile + Cards groups',
    accent: 'cyan',
  },
  {
    id: 'gl',
    who: 'gl',
    title: 'Group Lead',
    horizon: 'This sprint',
    question: 'Which teams, and how many people, can we put on it right now?',
    becomes: 'Sprint capacity',
    example: 'Sprint 14: 2 backend + 2 mobile devs',
    accent: 'emerald',
  },
  {
    id: 'tl',
    who: 'tl',
    title: 'Team Lead',
    horizon: 'This week',
    question: 'How do we cut it into small tasks that can be built and tested?',
    becomes: 'Epic + Jira tickets with acceptance criteria',
    example: 'FRZ-102: Mobile Freeze button + FaceID',
    accent: 'slate',
  },
  {
    id: 'you',
    who: 'dev',
    title: 'You',
    horizon: 'Next few days',
    question: 'How do I build it, prove it works, and get it reviewed?',
    becomes: 'Working code in production',
    example: 'Button → API call → handle double-tap. PR by Wednesday',
    accent: 'rose',
  },
]

/* ---------------- End-to-end request journey ---------------- */

export interface JStage {
  id: string
  n: number
  title: string
  who: AvatarKind[]
  whoLabel: string
  short: string
  what: string
  output: string
  gate: string
  accent: AccentKey
}

export const JOURNEY: JStage[] = [
  {
    id: 'intake',
    n: 1,
    title: 'Request comes in',
    who: ['cs'],
    whoLabel: 'Sales, Support, Customer Success',
    short: '“I lost my card at night and support has a 20-min queue.”',
    what: 'Sales, Support or CS hear a customer problem and log it with context: who, how often, how painful. Work also arrives as bugs, incidents and tech debt from engineering.',
    output: 'A logged request in the backlog',
    gate: 'It describes the customer’s problem, not only their suggested fix.',
    accent: 'amber',
  },
  {
    id: 'triage',
    n: 2,
    title: 'Triage & prioritize',
    who: ['pm', 'business'],
    whoLabel: 'PM with Business',
    short: 'How many customers? Fits our goals? What does it cost?',
    what: 'The PM checks how many customers are affected, how it fits the company goals and what it would cost. Business weighs in on priority against everything else.',
    output: 'A prioritized backlog item with an owner',
    gate: 'Priority and owner are set.',
    accent: 'blue',
  },
  {
    id: 'discover',
    n: 3,
    title: 'Discover & design',
    who: ['pm', 'ux', 'architect'],
    whoLabel: 'PM, UX / UI Designers, Architect',
    short: 'PRD + Figma designs + HLD',
    what: 'The PM writes the PRD. UX researches users and designs flows and prototypes. The Architect checks feasibility and writes the HLD.',
    output: 'PRD, designs and HLD',
    gate: 'Design and HLD are reviewed by engineering.',
    accent: 'cyan',
  },
  {
    id: 'plan',
    n: 4,
    title: 'Plan the work',
    who: ['pgm', 'gl', 'tl'],
    whoLabel: 'Project Mgr, Group Lead, Team Lead',
    short: 'Roadmap slot, sprint plan, Jira tickets',
    what: 'The Project Manager finds a delivery window across teams. The Group Lead assigns capacity. The Team Lead writes the LLD and the Jira tickets.',
    output: 'Roadmap slot, sprint plan, estimated tickets',
    gate: 'Tickets are small, clear and estimated (Definition of Ready).',
    accent: 'emerald',
  },
  {
    id: 'build',
    n: 5,
    title: 'Build',
    who: ['dev', 'ux'],
    whoLabel: 'Developers (UX reviews the result)',
    short: 'Code, unit tests, PR reviews',
    what: 'Developers implement the tickets, write unit tests and open Pull Requests that teammates review. The designer checks that the build matches the design.',
    output: 'Reviewed, merged code',
    gate: 'PR approved and automated tests pass.',
    accent: 'slate',
  },
  {
    id: 'test',
    n: 6,
    title: 'Test',
    who: ['qa', 'dev'],
    whoLabel: 'QA with Developers',
    short: 'Acceptance, edge cases, regression',
    what: 'QA verifies the acceptance criteria, edge cases and regressions. Automated tests run in CI on every push. Bugs go back to the developers.',
    output: 'Test results and bug reports',
    gate: 'No blocking bugs; acceptance criteria met (Definition of Done).',
    accent: 'rose',
  },
  {
    id: 'release',
    n: 7,
    title: 'Release & monitor',
    who: ['devops', 'dev'],
    whoLabel: 'DevOps / SRE with Developers',
    short: 'Flag, canary 10% → 100%, dashboards',
    what: 'DevOps/SRE and the team release behind a feature flag, roll out gradually and watch dashboards and alerts. Support then tells the customer it is live.',
    output: 'Live feature + monitoring dashboard',
    gate: 'Metrics look healthy at 10% before going to 100%.',
    accent: 'emerald',
  },
]

/* ---------------- Stories ---------------- */

export interface Beat {
  who: AvatarKind
  title: string
  text: string
}
export interface Story {
  id: 'csv' | 'knight'
  tab: string
  title: string
  badge: string
  accent: AccentKey
  beats: Beat[]
  lesson: string
}

export const STORIES: Story[] = [
  {
    id: 'csv',
    tab: 'The “one-day” button',
    title: 'The “one-day” CSV button',
    badge: 'Illustrative case',
    accent: 'blue',
    beats: [
      { who: 'cs', title: 'The request', text: 'Sales: “Our biggest customer needs a Download CSV button on the reports page. A day of work, right?”' },
      { who: 'pm', title: 'The “why”', text: 'The PM asks why. Their finance team copies tables into Excel for 3 hours every month-end.' },
      { who: 'architect', title: 'The surprise', text: 'Architect and designer: exporting millions of rows would time out the API. An emailed monthly report fits better.' },
      { who: 'dev', title: 'The junior’s question', text: 'In refinement a junior asks: “Which columns do they use?” Only 6 of 40. The query gets ten times lighter.' },
      { who: 'users', title: 'The result', text: 'A scheduled monthly report ships behind a flag in one sprint. Export-related support tickets drop.' },
    ],
    lesson: 'The ticket said “CSV button”. The need was “month-end in 10 minutes”. Understanding the why made the solution better and cheaper.',
  },
  {
    id: 'knight',
    tab: 'Knight Capital (real)',
    title: 'Knight Capital, 2012',
    badge: 'Real incident',
    accent: 'rose',
    beats: [
      { who: 'dev', title: 'The shortcut', text: 'A new feature reused an old feature flag. The old code behind it, unused since 2003, was never deleted.' },
      { who: 'devops', title: 'The manual deploy', text: 'The release was copied to the 8 servers by hand. One server never got the new code.' },
      { who: 'qa', title: 'The morning', text: 'The market opens. Seven servers behave. The eighth reads the flag and wakes up the old code.' },
      { who: 'business', title: 'The cost', text: 'In about 45 minutes the company lost roughly $440 million before the system was shut down.' },
      { who: 'tl', title: 'The lessons', text: 'Automate and verify deployments, delete dead code, never reuse a flag, and keep a kill switch with alerts.' },
    ],
    lesson: 'Every shortcut looked small. Together they ended a company in 45 minutes. This is why we review, automate and roll out gradually.',
  },
]

/* ---------------- Survival playbook ---------------- */

export interface Play {
  id: string
  title: string
  trigger: string
  accent: AccentKey
  steps: string[]
}

export const PLAYS: Play[] = [
  {
    id: 'unclear',
    title: 'The ticket is unclear',
    trigger: 'Before you write any code',
    accent: 'blue',
    steps: [
      'Re-read the title, description and acceptance criteria. Open every linked PRD, Figma and HLD.',
      'Check the parent epic, the comments and related PRs (git log / blame) for context.',
      'Write down: what the user can do after this ships, what is out of scope, how we will know it works.',
      'Comment on the ticket and tag your Team Lead / PM: “My understanding is X. Open questions: 1, 2. I will assume Y unless you say otherwise.”',
    ],
  },
  {
    id: 'stuck',
    title: 'I’m stuck on code',
    trigger: 'Timebox: about 30 minutes alone',
    accent: 'emerald',
    steps: [
      'Reproduce it in the smallest case. Read the full error and the logs, not just the first line.',
      'Search the codebase, docs and Slack. Write down what you tried as you go.',
      'Ask with five parts: goal, expected, actual, what I tried, link to code or PR.',
      'Offer to pair for 15 minutes with a senior dev. When solved, write the fix in the ticket.',
    ],
  },
  {
    id: 'blocked',
    title: 'Blocked on a PR or another team',
    trigger: 'Waiting on someone else',
    accent: 'cyan',
    steps: [
      'Keep PRs small, with a description, test notes and a self-review. Ping the reviewer after about a working day.',
      'API not ready? Check the contract (OpenAPI), ask for an ETA, and build against a mock or behind a flag.',
      'Link it in Jira as “blocked by” and tell your Team Lead today, with the impact on the sprint.',
      'Say it in standup. Never merge unreviewed to unblock yourself.',
    ],
  },
  {
    id: 'prod',
    title: 'Something broke in production',
    trigger: 'Tell first, fix second',
    accent: 'rose',
    steps: [
      'Post in the team or incident channel: what you see, since when, who is affected. Tag Team Lead and DevOps.',
      'Do not push a hotfix alone. Capture logs, trace IDs and screenshots.',
      'If there is a feature flag, turn it off with your Team Lead’s OK (rollback).',
      'Join the incident call, help where asked, and join the postmortem. It is about the process, not blame.',
    ],
  },
]
