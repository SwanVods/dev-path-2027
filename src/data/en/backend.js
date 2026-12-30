export default {
  hook: 'You look after the API, the database and everything people only notice when it breaks.',
  start: [
    ['Work out what data you have and who can see it', 'Write it down in plain words. That\'s usually when you notice what nobody has thought about yet.'],
    ['Sketch the database tables', 'Paper is fine. Take your time though, because this is the most annoying part to change later.'],
    ['Create the repo and start a local database', 'Run it in a container so your laptop doesn\'t fill up with database installs.'],
    ['Add a /health endpoint', 'All it does is say OK, and now you know the server really is running.'],
    ['Build one feature end to end', 'Take it from the incoming request through validation and into the database, then write a test for it.'],
    ['Deploy before you start the second one', 'Something always goes wrong with deploys, and it\'s easier to deal with while the app is small.'],
  ],
  tips: [
    'If you\'re not sure what to use, start with a single monolith and PostgreSQL. That combo lasts a long time.',
    'Change tables through migration files so the rest of the team can follow what happened.',
    'Put .env in .gitignore before your first commit, because it\'s a real headache once it has been pushed.',
  ],
  stages: [
    {
      title: 'HTTP & APIs',
      quest: 'Build a REST API for a to-do list with validation and pagination, then document it with OpenAPI.',
      topics: {
        'HTTP method': ['HTTP methods', 'GET reads, POST creates, PUT replaces everything, PATCH changes a part and DELETE removes. GET, PUT and DELETE are idempotent.'],
        'Status code': ['Status codes', 'You\'ll keep seeing 200, 201, 204, 301, 304, 400, 401, 403, 404, 409, 422, 429, 500, 502, 503 and 504.'],
        'Desain REST API': ['REST API design', 'Give resources names people can guess, and keep errors and pagination the same across every endpoint.'],
        'Validasi input': ['Input validation', 'Check everything the client sends again on the server, even if the frontend already did.'],
        'GraphQL, gRPC, WebSocket': ['GraphQL, gRPC, WebSocket', 'Just get acquainted, so you remember they exist when REST starts to feel like a stretch.'],
      },
    },
    {
      title: 'Databases',
      desc: 'Frameworks will come and go, while the SQL you learn now will still be useful in ten years.',
      quest: 'Design the tables for an online shop, fill them with a million rows, then find a slow query and speed it up with EXPLAIN ANALYZE.',
      topics: {
        'SQL inti': ['Core SQL', 'You should be able to write SELECT, JOIN, GROUP BY, HAVING, INSERT, UPDATE and DELETE on your own.'],
        'Pemodelan data': ['Data modeling', 'Learn to choose the right primary keys, foreign keys and constraints, and when it\'s fine to duplicate data on purpose.'],
        'Index & query plan': ['Indexes & query plans', 'Understand how indexes work, how to read EXPLAIN, and what the N+1 queries your ORM creates look like.'],
        'Transaksi & ACID': ['Transactions & ACID', 'Picture two people paying in the same second. Transactions, isolation levels and locking keep the data right.'],
        'NoSQL': ['NoSQL', 'There are document, key-value and wide-column stores, though a relational one is plenty for your first project.'],
      },
    },
    {
      title: 'Auth & security',
      desc: 'AI-written code often runs fine and still leaks right here, so go through it slowly.',
      quest: 'Add login to your API, then try to open another user\'s data and make sure you get turned away.',
      topics: {
        'Authentication': ['Authentication', 'Know how sessions differ from JWTs, how refresh tokens work, and how signing in with OAuth or OpenID Connect goes.'],
        'Authorization': ['Authorization', 'On every request, check that the data being asked for really belongs to that person.'],
        'Aturan wajib keamanan': ['Security rules to live by', 'Hash passwords with Argon2 or bcrypt, always use parameterized queries and HTTPS, and keep secrets out of Git.'],
        'OWASP Top 10': ['OWASP Top 10', 'It\'s a list of the holes found most often in web apps, and broken access control is one of the most common.'],
        'Rate limiting & CORS': ['Rate limiting & CORS', 'Limit how often each user can call you. CORS is only a browser rule, so your API still needs auth.'],
      },
    },
    {
      title: 'Quality & architecture',
      quest: 'Write integration tests against a real database in a container, then refactor one module while keeping them green.',
      topics: {
        'Testing': ['Testing', 'Unit tests suit logic, integration tests suit anything touching the database, and test the bad inputs too.'],
        'Struktur kode': ['Code structure', 'Keep the code that receives requests apart from the business rules and from the code that talks to the database.'],
        'Caching': ['Caching', 'Putting things in a cache is easy. Knowing when to throw them out is what gives people headaches.'],
        'Queue & background job': ['Queues & background jobs', 'Send emails and handle payments through a queue, and make sure nothing bad happens if a job runs twice.'],
        'Monolith vs microservices': ['Monolith vs microservices', 'Most projects are perfectly happy as a monolith. Microservices start to pay off once you have many teams.'],
      },
    },
    {
      title: 'Production',
      quest: 'Get your API onto a public server through CI, with logs, a health check and database backups.',
      topics: {
        'Docker': ['Docker', 'Learn to write a Dockerfile, understand volumes and networks, then run it all with docker compose.'],
        'Deploy & CI/CD': ['Deploy & CI/CD', 'Tests run on every push, migrations are safe, and you know how to go back to the last version.'],
        'Log, metric, trace': ['Logs, metrics, traces', 'Put a request ID in every log line so you can follow a single request when something goes wrong.'],
        'Skalabilitas': ['Scaling', 'Meet load balancers, connection pools and read replicas, and get used to building stateless apps.'],
        'System design dasar': ['System design basics', 'Practice guessing how much traffic you\'ll get, spotting what breaks first, and explaining why you chose what you chose.'],
      },
    },
  ],
  ai: {
    give: ['CRUD and the first migrations', 'Drafting unit tests', 'Explaining old code nobody documented'],
    keep: ['Shaping tables and transactions', 'Deciding who can access what', 'Making the call when production is down'],
  },
  boss: {
    title: 'A booking system that can\'t double-book',
    desc: 'There\'s one slot left, and 100 people hit the book button at the same moment.',
    req: [
      'Login for admins and regular users',
      'A test proving the slot is only sold once',
      'Notifications go through a queue and retry when they fail',
      'It\'s live and CI is green',
    ],
  },
}
