export default {
  hook: 'You find the bug before an angry user does.',
  start: [
    ['Use the app like a normal person', 'Spend about an hour without reading any docs, and note down everything that confuses you.'],
    ['Ask the team what would hurt most if it broke', 'It\'s usually login or payments, and that tells you where to start testing.'],
    ['Write a one-page checklist', 'Hardly anyone reads a thick test plan, while a short checklist gets used at every release.'],
    ['Test the API directly', 'You\'ll often find bugs faster here because there\'s no UI to click through.'],
    ['Automate a single flow', 'Take the most important one and get it stable before adding more.'],
    ['Run it on every pull request', 'If someone has to run it by hand, sooner or later they\'ll forget.'],
  ],
  tips: [
    'Join in while the feature is still being discussed, because one question can prevent a lot of bugs.',
    'Write one report per bug and include the steps to reproduce it, so developers don\'t have to come back and ask.',
    'Fix flaky tests quickly, because once people stop trusting one they ignore all of them.',
  ],
  stages: [
    {
      title: 'Thinking like a tester',
      quest: 'Take an app you use every day, find five bugs in it, and write them up so someone else can reproduce them.',
      topics: {
        'Jenis & level test': ['Types of tests', 'Know unit, integration, E2E, smoke, regression and UAT apart, so you\'re on the same page as your team.'],
        'Desain test case': ['Designing test cases', 'Equivalence partitioning and boundary values save you from trying every possible input.'],
        'Isi bug report': ['What goes in a bug report', 'Give it a clear title, the steps, what happened, what should have happened, the environment and some proof.'],
        'Severity vs priority': ['Severity vs priority', 'Severity is how bad it is and priority is how soon it needs fixing. A typo on the homepage is low severity and high priority.'],
        'Exploratory testing': ['Exploratory testing', 'Set a timer, decide what you\'re looking for, then wander around the app and take notes.'],
      },
    },
    {
      title: 'Manual & API testing',
      quest: 'Pick a public API and throw odd input at it, along with data that\'s too long and requests without auth.',
      topics: {
        'API testing': ['API testing', 'Check the status code, the shape of the response, auth and what happens with bad input.'],
        'SQL untuk QA': ['SQL for QA', 'With SELECT, WHERE, JOIN and COUNT you can see for yourself whether the data really got saved.'],
        'Browser DevTools': ['Browser DevTools', 'The Network tab tells you whether it\'s a frontend or backend problem before you report it.'],
        'Cross-browser & mobile': ['Cross-browser & mobile', 'Look at your visitor data and test on the devices people use most.'],
        'Aksesibilitas': ['Accessibility', 'Try the app with a keyboard and a screen reader, then compare it with the WCAG guidelines.'],
      },
    },
    {
      title: 'Automation',
      desc: 'Your job options and pay usually go up once you\'re comfortable with this part.',
      quest: 'Automate login through checkout on a demo site, then run it 20 times and make sure it passes every time.',
      topics: {
        'Satu bahasa program': ['One programming language', 'TypeScript, Python and Java are all fine, as long as you can read the developers\' code in it.'],
        'UI automation': ['UI automation', 'Find elements by role or label and rely on auto-waiting, since sleeps make tests slow and brittle.'],
        'Struktur test': ['Structuring tests', 'Make each test run on its own with clean data, and move repeated code into page objects or fixtures.'],
        'Menangani flaky test': ['Dealing with flaky tests', 'Find out why the result keeps changing, because if you only retry it the problem will be back.'],
        'Test pyramid': ['Test pyramid', 'Have lots of quick unit tests and save E2E for the flows that matter most.'],
      },
    },
    {
      title: 'Pipelines & performance',
      quest: 'Put your tests in CI, with a smoke test on every pull request and the full regression every night.',
      topics: {
        'Test di CI/CD': ['Tests in CI/CD', 'Run them in parallel, save a screenshot on failure, and block the merge while anything is red.'],
        'Performance testing': ['Performance testing', 'Look at p95 and p99, because the average hides the people who are stuck waiting.'],
        'Security testing dasar': ['Security testing basics', 'Start simple by logging in with two accounts and trying to open each other\'s data.'],
        'Contract testing': ['Contract testing', 'It catches a change in one service before it breaks another.'],
        'Observability': ['Observability', 'If you can read logs and traces, your bug report can point straight at the cause.'],
      },
    },
    {
      title: 'Quality strategy',
      quest: 'Write a one-page test strategy for a real product, including what you chose to leave untested and why.',
      topics: {
        'Risk-based testing': ['Risk-based testing', 'Login, payments and user data always go first, since they cost the most when they break.'],
        'Menguji fitur AI': ['Testing AI features', 'AI answers vary each time, so you need a set of examples and a passing score to judge them.'],
        'Review test hasil AI': ['Reviewing AI-written tests', 'Break the code for a minute and run the test. If it\'s still green, it isn\'t checking anything.'],
        'Metrik yang berguna': ['Useful metrics', 'Count the bugs that reached production, since even 90% coverage lets things through.'],
        'Komunikasi risiko': ['Talking about risk', 'Tell the team who will be affected and how badly, so you can decide together.'],
      },
    },
  ],
  ai: {
    give: ['A first list of test cases', 'Skeletons for automation scripts', 'Generating test data'],
    keep: ['Deciding what is riskiest', 'Making sure a test can really fail', 'Saying whether it\'s ready to ship'],
  },
  boss: {
    title: 'Rescue an open source project',
    desc: 'Find one with hardly any tests and make merging a lot less scary for its maintainers.',
    req: [
      'A written test strategy',
      'API and E2E tests running reliably in CI',
      'A load test with a p95 target',
      'Three real bugs reported to the maintainers',
    ],
  },
}
