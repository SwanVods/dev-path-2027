export default {
  hook: 'You turn AI models that sometimes talk nonsense into products people can use.',
  start: [
    ['Ask yourself if you even need AI', 'If a few lines of if-else will do it, great, you just saved yourself a lot of time.'],
    ['Collect about 20 real examples', 'Write down the answer you\'d call correct for each, since you\'ll be comparing against those.'],
    ['Try the simplest prompt you can', 'Call the API directly. A framework can come later if you feel the need.'],
    ['Count how many of the 20 it gets right', 'The number may be ugly, but now you have something to beat.'],
    ['Read every wrong answer', 'You\'ll usually see a pattern. Either the prompt is vague or the model is missing some information.'],
    ['Release it to a few people and keep logs', 'They\'ll ask strange things, which is perfect for growing your set of examples.'],
  ],
  tips: [
    'Start with the smartest model available, and try a cheaper one once the thing works.',
    'Don\'t rush into building a bunch of agents, because one tidy prompt is often enough.',
    'Set a spending limit before you share the link, because someone will always mess around with it.',
  ],
  stages: [
    {
      title: 'Engineering basics',
      desc: 'You can have a demo in a day. Getting people to trust it takes a lot longer.',
      quest: 'Build an API that calls an LLM and streams the answer, with timeouts, retries and a spending cap per user.',
      topics: {
        'Python atau TypeScript': ['Python or TypeScript', 'Either one works, as long as you\'re comfortable with async, typing and writing tests in it.'],
        'API & database': ['APIs & databases', 'You still need to build a simple backend, since users can\'t do much with a notebook.'],
        'Memanggil API model': ['Calling a model API', 'Learn how messages and system prompts work, how to stream answers and what to do about rate limits.'],
        'Istilah inti': ['Key terms', 'Know what token, context window, temperature, embedding, prompt caching, tool use, RAG, fine-tuning and eval mean.'],
        'Cara kerja LLM': ['How LLMs work', 'At heart the model guesses the next token, which explains why it sometimes makes things up.'],
      },
    },
    {
      title: 'Prompts & context',
      quest: 'Pull data out of 50 messy documents into JSON, then measure how accurate each field is.',
      topics: {
        'Prompt yang jelas': ['Clear prompts', 'Give it a goal, examples and clear limits, then keep versions in Git like any other code.'],
        'Structured output': ['Structured output', 'Ask for output that follows a JSON schema, and have a plan for when it still comes back invalid.'],
        'Context engineering': ['Context engineering', 'Choose the information the model really needs, because piling on more can make the results worse.'],
        'Biaya & latensi': ['Cost & latency', 'Use prompt caching and batching, and give the easy jobs to a smaller model.'],
        'Multimodal': ['Multimodal', 'Models can read images, documents and audio now, though they still slip on small details.'],
      },
    },
    {
      title: 'RAG & search',
      quest: 'Build Q&A over real documents that shows its sources and admits it when the answer isn\'t there.',
      topics: {
        'Embedding & vector search': ['Embeddings & vector search', 'Text becomes numbers so you can search by meaning. How you split the documents matters a lot.'],
        'Hybrid search & reranking': ['Hybrid search & reranking', 'Combine keyword and vector search, then rerank so the best matches come out on top.'],
        'Kutipan & grounding': ['Citations & grounding', 'Show the source with every answer so people can check it themselves.'],
        'Mengukur retrieval': ['Measuring retrieval', 'Measure search separately with recall@k and precision@k, so you know whether to blame the search or the model.'],
        'Kapan RAG tidak perlu': ['When you don\'t need RAG', 'If the document is short, just put the whole thing in the context. If your data is a table, SQL is a better fit.'],
      },
    },
    {
      title: 'Agents & tools',
      quest: 'Build an agent with three tools, one of which only runs after you approve it.',
      topics: {
        'Tool use': ['Tool use', 'Describe each tool as clearly as you can, and write error messages the model can learn from.'],
        'Workflow vs agent': ['Workflows vs agents', 'If you already know the steps, write them as normal code. Use an agent when the path isn\'t known up front.'],
        'MCP': ['MCP', 'It\'s a standard for connecting models to tools and data, so you don\'t keep writing connectors from scratch.'],
        'Prompt injection': ['Prompt injection', 'A web page or email can hide instructions for your agent, so limit what it\'s allowed to do.'],
        'Memori & state': ['Memory & state', 'On long tasks an agent has to save a summary so it can carry on without starting over.'],
      },
    },
    {
      title: 'Evals & production',
      quest: 'Collect 100 real cases and run evals in CI, so a change that lowers the score can\'t be merged.',
      topics: {
        'Evaluasi': ['Evals', 'Collect cases from real users, check what you can with code, and compare the LLM\'s grading with a human\'s.'],
        'Tracing & monitoring': ['Tracing & monitoring', 'Save prompts, tool calls, costs and user feedback so you can trace a strange answer.'],
        'Guardrail & privasi': ['Guardrails & privacy', 'Mask personal data before it goes to the model, and decide how long you keep the logs.'],
        'Fine-tuning': ['Fine-tuning', 'Try this once prompts and RAG have hit a wall, because it takes clean data and a fair amount of time.'],
        'Model open-weight': ['Open-weight models', 'You can run a model yourself, but first add up the GPU bill and the work of looking after it.'],
      },
    },
  ],
  ai: {
    give: ['Prompt variations and test data', 'Routine integration code', 'A first pass over thousands of outputs'],
    keep: ['Defining what a good answer looks like', 'Reading the raw outputs yourself', 'Limiting what the agent may do'],
  },
  boss: {
    title: 'An assistant that can say I don\'t know',
    desc: 'Take one narrow topic you know well and measure how often it gets things right.',
    req: [
      'Evals on 100+ cases running in CI',
      'Answers cite a source, and it declines when there is none',
      'Tested against prompt injection',
      'Cost and time logged per question',
    ],
  },
}
