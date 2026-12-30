export default {
  hook: 'You make releases boring and keep the servers running.',
  start: [
    ['Ask how they release today', 'Write down every manual step, because that list is what you\'ll automate one by one.'],
    ['Get the app running on your laptop', 'If that takes half a day, fix it before anything else.'],
    ['Put it in Docker', 'Now it runs the same on your laptop, your teammate\'s and the server.'],
    ['Set up CI for tests and builds', 'Run it on every pull request so broken code gets caught before it reaches main.'],
    ['Automate deploys to staging', 'Let it run there for a few weeks until the team trusts it, then move on to production.'],
    ['Add an alert for when it goes down', 'Practice one rollback while you\'re at it, so you won\'t panic when it\'s real.'],
  ],
  tips: [
    'With a single server, Kubernetes will only give you extra work you don\'t need yet.',
    'When you catch yourself doing something for the second time, that\'s a good moment to script it.',
    'Read the whole terraform plan every time, because one destroy line you missed can take a database with it.',
  ],
  stages: [
    {
      title: 'Linux & networking',
      desc: 'Entry-level DevOps jobs are rare, so many people get here through backend or sysadmin work.',
      quest: 'Rent a cheap VPS, lock down SSH, then set up Nginx with HTTPS and host one app on it.',
      topics: {
        'Administrasi Linux': ['Linux administration', 'Be comfortable with processes, systemd, permissions, disks and reading logs through journalctl.'],
        'Perintah diagnosis': ['Commands for diagnosis', 'When a server acts up, your fingers should already be typing top, df, du, free, ss, dig, curl, lsof or journalctl.'],
        'Port umum': ['Common ports', 'Memorize 22 for SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3306 MySQL, 5432 PostgreSQL and 6379 Redis.'],
        'Jaringan': ['Networking', 'Understand IPs, subnets, DNS, firewalls, load balancers and TLS, because many problems end up being one of those.'],
        'Scripting': ['Scripting', 'Bash is great for short scripts. Once the logic gets long, you\'re better off in Python or Go.'],
      },
    },
    {
      title: 'Containers & CI/CD',
      quest: 'Build a pipeline that tests, builds an image, scans it and deploys on its own whenever something lands on main.',
      topics: {
        'Docker': ['Docker', 'Learn to make small images with multi-stage builds and run containers as a regular user.'],
        'Pipeline CI/CD': ['CI/CD pipelines', 'It runs linting, tests, the build and the deploy. Keep it to a few minutes so people don\'t mind waiting.'],
        'Strategi deploy': ['Deployment strategies', 'Know rolling, blue-green and canary releases, and make sure you\'ve tried a rollback yourself.'],
        'Manajemen secret': ['Managing secrets', 'Keep them in Vault or a secret manager and rotate them. Check your logs as well, since that\'s where they often leak.'],
        'Supply chain': ['Supply chain', 'Pin your dependency versions and scan your images so a tampered package doesn\'t slip in.'],
      },
    },
    {
      title: 'Cloud & IaC',
      quest: 'Create a network, a server and a database with Terraform, delete everything, then bring it back with one command.',
      topics: {
        'Satu cloud provider': ['One cloud provider', 'Go deep on one of AWS, GCP or Azure. The ideas are similar, so moving to another is easy later.'],
        'Infrastructure as Code': ['Infrastructure as Code', 'Understand state, modules and drift, and always read the plan before you apply it.'],
        'IAM & least privilege': ['IAM & least privilege', 'Grant only what\'s needed and use temporary credentials, since many cloud incidents start with loose permissions.'],
        'Configuration management': ['Configuration management', 'Ansible is still useful when you have servers that need looking after one by one.'],
        'Biaya cloud': ['Cloud costs', 'Set a budget alert and tag every resource so the bill doesn\'t come as a shock.'],
      },
    },
    {
      title: 'Kubernetes',
      desc: 'Lots of teams use it before they need it, so don\'t worry if you haven\'t got here yet.',
      quest: 'Deploy an app to a local cluster, kill a pod while there\'s traffic, and see if any requests fail.',
      topics: {
        'Objek inti': ['Core objects', 'Start with Pods, Deployments, Services, Ingress, ConfigMaps and Secrets, since nearly everything is built from those.'],
        'kubectl harian': ['Everyday kubectl', 'Day to day you\'ll use get, describe, logs, exec, apply, port-forward, rollout status and rollout undo.'],
        'Probe & resource': ['Probes & resources', 'If your pod keeps restarting, the liveness probe is probably too strict or the memory limit too low.'],
        'Helm & GitOps': ['Helm & GitOps', 'Helm handles manifest templates, and GitOps keeps the cluster matching whatever is in Git.'],
        'Autoscaling': ['Autoscaling', 'HPA can add pods when things get busy, provided you pick a sensible metric.'],
      },
    },
    {
      title: 'Observability & incidents',
      quest: 'Break your practice server, wait for the alert, fix it, then write down what happened.',
      topics: {
        'Metric, log, trace': ['Metrics, logs, traces', 'Build dashboards you\'d really open during an incident and delete the others.'],
        'Alerting': ['Alerting', 'Alerts should fire when users start to feel it, and the ones nobody reacts to are better deleted.'],
        'Backup & recovery': ['Backups & recovery', 'Agree how much data you can lose and how long you can be down, then practice restoring within those limits.'],
        'Incident response': ['Incident response', 'During an incident, get the service back first and look for the cause once things have calmed down.'],
        'Platform engineering': ['Platform engineering', 'Build tools and templates so developers can ship without having to wait for you.'],
      },
    },
  ],
  ai: {
    give: ['Drafting Dockerfiles and pipelines', 'Summarizing long logs', 'Throwaway scripts'],
    keep: ['Approving apply and delete in production', 'Designing IAM and networking', 'Making decisions during an incident'],
  },
  boss: {
    title: 'A release pipeline where you just push',
    desc: 'Developers push their code, and if something goes wrong the system goes back to the old version by itself.',
    req: [
      'All infrastructure comes from Terraform',
      'Canary releases that roll back when errors rise',
      'Dashboards and alerts people use',
      'You have simulated an outage and written the postmortem',
    ],
  },
}
