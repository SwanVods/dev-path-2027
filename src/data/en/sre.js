export default {
  hook: 'You keep big systems standing when everyone shows up at once.',
  start: [
    ['Draw the path of a single request', 'Go from the user\'s phone to the database, including everything it passes along the way.'],
    ['Mark whatever would take everything down', 'There\'s usually one database or server with no backup, and that becomes your first job.'],
    ['Set up four basic charts', 'Traffic, errors, latency and saturation will answer most of your questions.'],
    ['Agree on one SLO with the team', 'For example, 99.9% of login attempts should succeed each month.'],
    ['Create one alert from that SLO', 'Also write down what the person it wakes up is supposed to do.'],
    ['Try restoring the backup', 'You want to find out it\'s broken today, while the real database is still there.'],
  ],
  tips: [
    'Set a budget alert on day one, since a small cloud misconfiguration can turn into a nasty bill.',
    'In an incident, focus on getting things running and save your curiosity about the cause for later.',
    'If there\'s an alert you always silence before going back to sleep, delete it, because it clearly doesn\'t matter.',
  ],
  stages: [
    {
      title: 'Systems & networking',
      quest: 'Make an app run out of memory, then disk, then file descriptors, and note how each one looks.',
      topics: {
        'Linux internals': ['Linux internals', 'Understand processes, memory, file descriptors, cgroups and why the OOM killer just shot your app.'],
        'TCP/IP, DNS, TLS': ['TCP/IP, DNS, TLS', 'Plenty of outages turn out to be a timeout, a DNS TTL or a certificate someone forgot to renew.'],
        'Metode USE & RED': ['USE & RED methods', 'For resources use USE, which stands for utilization, saturation, errors. For services use RED, meaning rate, errors, duration.'],
        'Coding untuk otomasi': ['Coding for automation', 'You\'ll build your own tools a lot, and Go or Python are the usual choices.'],
        'Performa Linux': ['Linux performance', 'When normal metrics run out of answers, you\'ll reach for strace, perf, tcpdump or eBPF.'],
      },
    },
    {
      title: 'Cloud architecture',
      quest: 'Design a 3-tier app across two availability zones, then switch one off and see what happens.',
      topics: {
        'VPC & routing': ['VPC & routing', 'Understand public and private subnets, NAT, security groups and how services talk over the internal network.'],
        'Compute & storage': ['Compute & storage', 'Know when to use VMs, containers or serverless, and how block storage differs from object storage.'],
        'IAM': ['IAM', 'Control who can do what with roles and policies, and keep audit logs so you can trace it.'],
        'Multi-AZ & region': ['Multi-AZ & regions', 'Spreading over several zones makes you sturdier, though cost and latency go up with it.'],
        'Shared responsibility': ['Shared responsibility', 'The provider looks after the hardware, while your configuration and data are still on you.'],
      },
    },
    {
      title: 'SLOs & observability',
      quest: 'Write an SLO for one service, add a burn rate alert, and agree on what you\'ll do when the error budget runs out.',
      topics: {
        'SLI, SLO, error budget': ['SLIs, SLOs, error budgets', 'Measure what users feel, and when the error budget runs out the team pauses features to work on stability.'],
        'Arti angka 9': ['What the nines mean', 'Over 30 days, 99% allows about 7.2 hours of downtime, 99.9% about 43 minutes and 99.99% only about 4.3 minutes.'],
        'Metric, log, trace': ['Metrics, logs, traces', 'Learn to read percentiles and histograms, and watch out for labels that make your metric count explode.'],
        'Alert burn rate': ['Burn rate alerts', 'This alert goes off when you\'re spending your error budget faster than you should.'],
        'OpenTelemetry': ['OpenTelemetry', 'With this standard you can switch monitoring vendors without digging through your app code.'],
      },
    },
    {
      title: 'Resilience',
      desc: 'Everything you depend on will fail one day, so it\'s worth thinking about it now.',
      quest: 'Slow one dependency down by 5 seconds and check whether the other services still work.',
      topics: {
        'Timeout, retry, backoff': ['Timeouts, retries, backoff', 'Wait longer between retries and add some randomness, so a struggling server doesn\'t get hammered.'],
        'Circuit breaker & bulkhead': ['Circuit breakers & bulkheads', 'The goal is to stop one broken part from dragging the others down.'],
        'Capacity planning': ['Capacity planning', 'Test until you know the limit, leave some headroom, and check your cloud quotas before a big event.'],
        'Sistem terdistribusi': ['Distributed systems', 'Get familiar with consensus, quorums, eventual consistency and the split-brain problem.'],
        'Chaos engineering': ['Chaos engineering', 'Break something small on purpose to see how it reacts, and make sure you can stop at any time.'],
      },
    },
    {
      title: 'Incidents & culture',
      quest: 'Run a pretend incident with two friends and lead it yourself, then write up the timeline and what you\'d fix.',
      topics: {
        'Incident command': ['Incident command', 'Have one person lead, keep the conversation in one channel, and send regular updates.'],
        'Postmortem': ['Postmortems', 'Talk about why the system allowed it, then list fixes with a name and a date next to each.'],
        'Runbook': ['Runbooks', 'Make it as clear as you can, because whoever reads it probably just woke up at 3 a.m.'],
        'Toil': ['Toil', 'Count the hours you lose each week to repetitive manual work, then automate the biggest one.'],
        'FinOps': ['FinOps', 'Keep an eye on cost per request, and regularly switch off things nobody uses anymore.'],
      },
    },
  ],
  ai: {
    give: ['Spotting patterns in logs and metrics', 'Drafting runbooks', 'Writing queries and dashboards'],
    keep: ['Agreeing on SLOs with the business', 'Anything that changes production', 'Judging how bad a failure could get'],
  },
  boss: {
    title: 'Attack your own service for an hour',
    desc: 'Switch off whatever you like and see whether people can still use it.',
    req: [
      'Written SLOs and an error budget',
      'Keeps running with one zone down',
      'A burn rate alert that has actually fired',
      'Postmortems for two failures',
    ],
  },
}
