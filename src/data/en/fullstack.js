export default {
  hook: 'You own a product all the way from the screen to the server.',
  start: [
    ['Talk to someone who has the problem', 'You should come out of it with one sentence about what the app is going to fix.'],
    ['Pick the one flow that matters most', 'Write the other ideas down. You\'ll find out soon enough which ones people need.'],
    ['Use a stack you already know', 'Building a product while learning a new framework is exhausting, and usually neither gets finished.'],
    ['Create the tables and add auth', 'Grab an existing library for auth, since it\'s easy to get wrong on your own.'],
    ['Wire that flow from UI to database', 'It can look rough for now, as long as real data is moving through it.'],
    ['Deploy it and ask a friend to try', 'Just watch them use it. What confuses them will surprise you.'],
  ],
  tips: [
    'Settings pages and dark mode can wait until someone is really using the thing.',
    'Hiding a button in the UI doesn\'t protect anything, so check permissions on the server too.',
    'If you\'re itching to try something new, do it in a side project nobody is waiting for.',
  ],
  stages: [
    {
      title: 'Front of house',
      quest: 'Build a list page and a detail page, and take care of how they look while loading, broken or empty.',
      topics: {
        'HTML, CSS, responsive': ['HTML, CSS, responsive', 'You should be able to build a layout yourself with Flexbox and Grid, starting at phone size.'],
        'TypeScript': ['TypeScript', 'The nice thing about one language is that frontend and backend can share the same types.'],
        'Satu framework UI': ['One UI framework', 'Choose one and stay until components, state, forms and routing all make sense.'],
        'State server vs UI': ['Server state vs UI state', 'Let a fetching library look after server data, so UI state only holds small things like which tab is open.'],
        'Aksesibilitas dasar': ['Accessibility basics', 'Label your forms, keep the focus visible, and try using the page with just a keyboard.'],
      },
    },
    {
      title: 'Back of house',
      desc: 'Plenty of people call themselves fullstack and hardly ever touch this part.',
      quest: 'Build the API behind those pages and make sure weird input gets a clear error back.',
      topics: {
        'HTTP & status code': ['HTTP & status codes', 'Know what 2xx, 3xx, 4xx and 5xx mean, plus the Content-Type, Authorization and Cache-Control headers.'],
        'Desain API': ['API design', 'REST or typed RPC are both fine, as long as the server double-checks whatever the form sent.'],
        'Logika bisnis di server': ['Business logic on the server', 'Work out prices, stock and permissions on the server, because people can tamper with anything in the browser.'],
        'Background job': ['Background jobs', 'Run emails and slow work in the background so nobody sits there watching a spinner.'],
        'Real-time': ['Real-time', 'Try polling first, since it\'s often enough, and move to SSE or WebSocket if it feels too slow.'],
      },
    },
    {
      title: 'Data & auth',
      quest: 'Add login so people only see their own data, then change the ID in the URL and see if you can get through.',
      topics: {
        'SQL inti': ['Core SQL', 'Even with an ORM, you still need to be able to write SELECT, JOIN, GROUP BY, INSERT, UPDATE and DELETE.'],
        'Skema & migrasi': ['Schemas & migrations', 'Learn relations, constraints and indexes, and how to change a table while people are still using the app.'],
        'Session & auth': ['Sessions & auth', 'Keep sessions in an httpOnly cookie and use a mature library for OAuth and password resets.'],
        'Otorisasi per baris': ['Row-level authorization', 'Filter every query by whoever owns the data, whether that\'s a user or an organization.'],
        'Celah umum': ['Common holes', 'The usual suspects are IDOR, XSS, CSRF, SQL injection and secrets that end up in the browser.'],
      },
    },
    {
      title: 'Putting it together',
      quest: 'Add sandbox payments. Webhooks sometimes arrive twice, so make sure nobody gets charged twice.',
      topics: {
        'Integrasi pihak ketiga': ['Third-party integrations', 'For payments, email and storage, always verify the webhook signature before you trust what\'s inside.'],
        'E2E testing': ['E2E testing', 'Start with the flow that makes money, because that\'s where bugs cost the most.'],
        'Upload file': ['File uploads', 'Hand out a presigned URL so files go straight to object storage, and limit their size and type.'],
        'Fitur berbasis LLM': ['LLM features', 'On top of streaming and structured output, think about cost limits and what happens when the answer is nonsense.'],
        'SSR & caching': ['SSR & caching', 'Know which pages render on the server and which ones are safe to cache.'],
      },
    },
    {
      title: 'Ship & maintain',
      quest: 'Put it on a real domain, find five people to use it, and fix the first three things they complain about.',
      topics: {
        'Deploy': ['Deploy', 'You\'ll be handling previews, domains, HTTPS, environment variables and rolling back to an older version.'],
        'CI/CD': ['CI/CD', 'Linting, type checks, tests and the build all run by themselves on every pull request.'],
        'Monitoring': ['Monitoring', 'Set up error tracking and uptime checks so you hear about a problem before users complain.'],
        'Backup & restore': ['Backups & restores', 'Try a restore now and then. A lot of people find out their backup is broken on the day they need it.'],
        'Memotong scope': ['Cutting scope', 'Get used to saying this one can wait, because you\'ll always have more ideas than time.'],
      },
    },
  ],
  ai: {
    give: ['Scaffolding a feature from database to UI', 'Forms, tables and admin pages', 'First-pass integrations from the docs'],
    keep: ['Checking permissions in every query', 'Deciding what runs on the server', 'Choosing which features are worth building'],
  },
  boss: {
    title: 'A small SaaS for someone you know',
    desc: 'Find something that annoys them every week and build a fix they end up using.',
    req: [
      'Organizations, member invites and roles',
      'Sandbox payments that survive duplicate webhooks',
      'A test that proves organizations can\'t see each other\'s data',
      'At least five people using it',
    ],
  },
}
