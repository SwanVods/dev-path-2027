export default {
  hook: 'You find the holes before someone with bad intentions does.',
  start: [
    ['Get permission in writing', 'Testing someone\'s system without it can be a crime, even when you mean well.'],
    ['Draw how the data flows', 'Mark every place that accepts data from outside, because that\'s where an attacker gets in.'],
    ['Pretend you are the attacker', 'What would you want from this system, and how would you get to it?'],
    ['Check the easy things first', 'Secrets left in a repo and outdated dependencies still turn up surprisingly often.'],
    ['Make two accounts and try opening each other\'s data', 'Scanners rarely catch this kind of hole, so you have to try it by hand.'],
    ['Report the three worst ones', 'Include how to fix them so the developers can get going right away.'],
  ],
  tips: [
    'Filter the scanner results before passing them on, because developers stop reading after too many false alarms.',
    'A lab or an app you built yourself is more than enough to learn on.',
    'If a secret gets pushed, revoke the key right away. Deleting the commit doesn\'t make it safe again.',
  ],
  stages: [
    {
      title: 'Foundations',
      quest: 'Capture HTTP and HTTPS traffic on your own network and see which parts you can still read.',
      topics: {
        'Jaringan': ['Networking', 'Know TCP/IP, DNS and TLS well enough to read a packet capture and notice what looks off.'],
        'Linux & Windows': ['Linux & Windows', 'Learn permissions, processes and logs on both, plus basic Active Directory, since many offices run on it.'],
        'CIA & prinsip dasar': ['CIA & core principles', 'CIA stands for confidentiality, integrity and availability. Also remember least privilege, defense in depth and fail secure.'],
        'Scripting': ['Scripting', 'You\'ll use Python and Bash to automate checks and prove the holes you find.'],
        'Etika & hukum': ['Ethics & law', 'Understand the limits of your permission, how to disclose a hole responsibly and what the law says where you live.'],
      },
    },
    {
      title: 'Web security',
      quest: 'Work through 30 labs on PortSwigger Academy, and after each one write down how you\'d close the hole.',
      topics: {
        'Kategori OWASP Top 10': ['OWASP Top 10 categories', 'Among the ones to remember are broken access control, misconfiguration, supply chain, cryptographic failures and injection.'],
        'Injection & XSS': ['Injection & XSS', 'Learn why user input can end up running as code, how to prove it and how to close it.'],
        'Access control': ['Access control', 'Change an ID or a role and see whether you can open something you shouldn\'t.'],
        'Auth & session': ['Auth & sessions', 'Look for weak spots in JWT, OAuth and especially password resets, which are often thrown together.'],
        'SSRF & file upload': ['SSRF & file uploads', 'These let someone make the server reach into the internal network or store a dangerous file.'],
      },
    },
    {
      title: 'Secure development',
      quest: 'Write a threat model for one app, then add SAST and secret scanning to its CI.',
      topics: {
        'Threat modeling': ['Threat modeling', 'Ask what you\'re protecting, who might attack it and how. STRIDE helps you avoid missing anything.'],
        'Code review keamanan': ['Security code review', 'Begin with the code that takes input, handles auth and touches data, because that\'s where the risk is.'],
        'SAST, DAST, SCA': ['SAST, DAST, SCA', 'These scan your code, your running app and your dependencies. Expect false alarms and filter them.'],
        'Kriptografi praktis': ['Practical cryptography', 'Know how hashing differs from encryption, and use an existing library, because homemade crypto almost always goes wrong.'],
        'Supply chain': ['Supply chain', 'Check package names an AI suggests, because some don\'t exist and a scammer could register them.'],
      },
    },
    {
      title: 'Cloud & detection',
      desc: 'Assume someone will get in one day, and think about how you\'d notice quickly.',
      quest: 'Gather your logs in one place, write a brute force detection, then attack your own lab until the alarm goes off.',
      topics: {
        'Cloud security': ['Cloud security', 'Public buckets and overly generous permissions are still behind a lot of leaks.'],
        'Log & SIEM': ['Logs & SIEM', 'Collect logs from every system so you can connect events that look harmless on their own.'],
        'MITRE ATT&CK': ['MITRE ATT&CK', 'It lists the techniques attackers use, so you can see which ones you\'d miss.'],
        'Detection engineering': ['Detection engineering', 'Detection rules live in Git and get tested, just like application code.'],
        'Container & Kubernetes': ['Containers & Kubernetes', 'Check the images, the RBAC permissions and whether pods can talk to each other when they don\'t need to.'],
      },
    },
    {
      title: 'Response & AI security',
      quest: 'Get some friends to act out a leaked API key and time how long it takes to revoke it.',
      topics: {
        'Fase incident response': ['Incident response phases', 'The order is preparation, identification, containment, eradication, recovery and then lessons learned.'],
        'Forensik dasar': ['Forensics basics', 'Secure the evidence before you clean up, then piece together what happened from the start.'],
        'Keamanan aplikasi LLM': ['LLM app security', 'Check whether the agent has too much access, and what it does when it reads text meant to trick it.'],
        'Menulis laporan': ['Writing reports', 'Explain the impact, show the proof and the steps, then describe the fix in plain language.'],
        'Compliance': ['Compliance', 'Get to know ISO 27001, SOC 2, PCI DSS and your local privacy law, because clients will ask.'],
      },
    },
  ],
  ai: {
    give: ['Sorting scanner results', 'Drafting detection rules', 'Explaining unfamiliar code or logs'],
    keep: ['Judging how serious a hole is', 'Finding flaws in the business logic', 'Handling permission and scope'],
  },
  boss: {
    title: 'Break into your own app',
    desc: 'Today you\'re the attacker, and tomorrow you have to close everything you found.',
    req: [
      'A written threat model',
      'A pentest report with at least five findings',
      'Every finding fixed and tested again',
      'A detection for when the same attack comes back',
    ],
  },
}
