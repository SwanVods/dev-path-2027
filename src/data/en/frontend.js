export default {
  hook: 'You build the part people actually see and click on.',
  start: [
    ['Open the design and look for repeats', 'Buttons, cards and inputs that keep showing up will become your components.'],
    ['Create an empty project', 'When it asks for a template, go with TypeScript.'],
    ['Deploy it while it is still empty', 'That way you have a link to send people from day one.'],
    ['Set up colors, fonts and spacing', 'Much nicer to do it now than to fix it page by page later.'],
    ['Build one page with fake data', 'Start at phone size, since that\'s where most people will open it.'],
    ['Then hook it up to the API', 'While you\'re there, decide what it looks like when it\'s loading, empty or broken.'],
  ],
  tips: [
    'useState will carry a small project just fine, so leave Redux and friends until you actually feel the pain.',
    'Designers often forget to draw the empty state, so ask about it early.',
    'Open it on a real phone every day, because it can feel very different from your laptop.',
  ],
  stages: [
    {
      title: 'HTML & CSS',
      desc: 'It looks basic, and plenty of people still trip over it in interviews.',
      quest: 'Copy a landing page you like using plain HTML and CSS, and keep it tidy from 360px all the way to 1440px.',
      topics: {
        'HTML semantik': ['Semantic HTML', 'Use header, nav, main and button for what they\'re meant for, and give every form input a label.'],
        'Box model & unit': ['Box model & units', 'An element\'s size comes from content, padding, border and then margin. Know px, rem, %, vw and fr by heart too.'],
        'Flexbox & Grid': ['Flexbox & Grid', 'Reach for Flexbox when things flow in one direction, and Grid when you need rows and columns together.'],
        'Responsive design': ['Responsive design', 'Write the phone version first, then add media or container queries as the screen gets wider.'],
        'Cascade & specificity': ['Cascade & specificity', 'When a style does nothing, some stronger selector is usually winning. Once you get this, you rarely need !important.'],
      },
    },
    {
      title: 'JavaScript & TypeScript',
      quest: 'Build a search box in plain TypeScript that waits for people to stop typing, shows a loading state and cancels stale requests.',
      topics: {
        'JavaScript inti': ['Core JavaScript', 'Get comfortable with scope, closures, this, modules and the difference between a value and a reference.'],
        'Array method': ['Array methods', 'Memorize map, filter, find, some, every, reduce, slice and splice. Careful with sort, it changes the original array.'],
        'Async & event loop': ['Async & event loop', 'You\'ll run into Promises, async/await and fetch constantly, so learn what order they run in and how to cancel a request.'],
        'DOM & event': ['DOM & events', 'Understand how events bubble up, when delegation helps, and how to stop a form from doing its default thing.'],
        'TypeScript': ['TypeScript', 'Start with interfaces, unions, narrowing and basic generics. AI likes to sneak in any, so keep an eye out.'],
      },
    },
    {
      title: 'Framework',
      desc: 'Just pick one. If you can\'t decide, take React, since it has the most job openings.',
      quest: 'Build a dashboard fed by an API and keep the filters in the URL, so someone else can open your link and see the same thing.',
      topics: {
        'Component & props': ['Components & props', 'Learn to split a page into small pieces you can rearrange, and notice when one component has grown too big.'],
        'State & re-render': ['State & re-render', 'Find out why components re-render, when state should move up to the parent, and why lists need keys.'],
        'Data fetching': ['Data fetching', 'Every fetch needs a loading, error and empty state. Let a library handle the caching.'],
        'Routing & form': ['Routing & forms', 'Keep filters and tabs in the URL, and write form errors that actually help someone fix the problem.'],
        'CSR, SSR, SSG, RSC': ['CSR, SSR, SSG, RSC', 'It all comes down to where and when the HTML gets made, which then affects SEO, speed and server cost.'],
      },
    },
    {
      title: 'UI quality',
      desc: 'AI tends to skip this part, which is why your work can stand out here.',
      quest: 'Use your dashboard without touching the mouse and fix every spot where you get stuck.',
      topics: {
        'Aksesibilitas': ['Accessibility', 'People should be able to use the page with a keyboard, see where the focus is, and read text with at least 4.5:1 contrast.'],
        'Core Web Vitals': ['Core Web Vitals', 'Aim for LCP under 2.5 seconds, INP under 200 ms and CLS under 0.1.'],
        'Performa': ['Performance', 'It\'s usually images, fonts or an oversized bundle slowing things down, so look there first.'],
        'Testing UI': ['UI testing', 'Test the way a person would use it, and make sure login and checkout have E2E tests.'],
        'Design system': ['Design systems', 'You\'ll be working with color tokens, shared components and Figma files that deserve a careful read.'],
      },
    },
    {
      title: 'Production',
      quest: 'Set up a preview deploy for every pull request, add error tracking, then chase your mobile Core Web Vitals until they\'re green.',
      topics: {
        'Browser DevTools': ['Browser DevTools', 'The Network and Performance tabs will be open all day, especially once you start simulating slow internet.'],
        'Keamanan frontend': ['Frontend security', 'Learn XSS, CSRF and CSP. And remember anyone can read your bundle, including that API key you left in it.'],
        'Build & deploy': ['Build & deploy', 'Know how the bundler, environment variables and cache headers work, so nobody gets stuck on an old version.'],
        'SEO & metadata': ['SEO & metadata', 'Fill in the title, description and Open Graph tags so your links look good when people share them.'],
        'Internasionalisasi': ['Internationalization', 'Dates and currencies change per country, and translated text is often longer than you planned for.'],
      },
    },
  ],
  ai: {
    give: ['First-pass markup from a design', 'Near-identical component variants', 'Moving JavaScript over to TypeScript'],
    keep: ['Trying it on real devices', 'Making sure everyone can use it', 'Deciding how state and components fit together'],
  },
  boss: {
    title: 'A checkout app that works offline',
    desc: 'The shop should be able to keep selling even if the internet is down all day.',
    req: [
      'Data is saved on the device and syncs once it is back online',
      'Every feature works from the keyboard',
      'Core Web Vitals are green on mobile',
      'There is an E2E test that runs offline',
    ],
  },
}
