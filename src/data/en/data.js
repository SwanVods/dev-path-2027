export default {
  hook: 'You collect messy data and clean it up until other people can use it.',
  start: [
    ['Ask what decision the data is for', 'If nobody can answer, chances are nobody will open the dashboard either.'],
    ['Take a look at the raw data', 'There are nearly always surprises, like duplicate rows, empty columns or three different date formats.'],
    ['Decide what one row stands for', 'Is it an order, or a product inside an order? If that\'s unclear, your numbers will be a mess.'],
    ['Store the raw data untouched', 'Clean it in another table, so you can start over if your logic turns out to be wrong.'],
    ['Build one final table you trust', 'Compare the totals with the original source before you show it to anyone.'],
    ['Then put it on a schedule', 'To begin with, a script and a cron job really are enough.'],
  ],
  tips: [
    'As long as the data fits on your laptop, DuckDB or Postgres is far more pleasant than setting up Spark.',
    'Assume your pipeline will run twice one day, and make sure that doesn\'t double the data.',
    'Store every timestamp in UTC and convert it only when you display it. It saves a lot of confusion.',
  ],
  stages: [
    {
      title: 'SQL & Python',
      quest: 'Grab a public dataset you like, clean it with Python, then use SQL to answer ten things you\'re curious about.',
      topics: {
        'SQL inti': ['Core SQL', 'You\'ll write JOIN, GROUP BY, HAVING, CTEs, CASE and COALESCE nearly every day.'],
        'Window function': ['Window functions', 'ROW_NUMBER, RANK, LAG, LEAD and SUM OVER come up in interviews all the time, so practice until they\'re easy.'],
        'Python untuk data': ['Python for data', 'You\'ll be reading files, calling APIs and working with tables in pandas or Polars.'],
        'Jebakan data': ['Data traps', 'Watch out for NULLs, duplicates, time zones and joins that quietly multiply your rows.'],
        'Format file': ['File formats', 'Anyone can open a CSV, but for big data Parquet is a lot smaller and faster.'],
      },
    },
    {
      title: 'Modeling & warehouses',
      quest: 'Design a star schema for an online shop with one fact and four dimensions, then work out monthly revenue from it.',
      topics: {
        'Dimensional modeling': ['Dimensional modeling', 'Decide what one row means first, then split the data into fact and dimension tables.'],
        'OLTP vs OLAP': ['OLTP vs OLAP', 'Heavy reports deserve their own home, so they don\'t slow down the app your users are on.'],
        'Transformasi berlapis': ['Layered transformations', 'Split things into raw, staging and mart, and never touch the raw layer.'],
        'Slowly changing dimension': ['Slowly changing dimensions', 'This is how you keep history when data changes, like a customer moving to another city. Start with types 1 and 2.'],
        'Lakehouse': ['Lakehouse', 'Iceberg and Delta Lake let you treat files in object storage like database tables.'],
      },
    },
    {
      title: 'Pipelines',
      quest: 'Build a daily pipeline from an API to a warehouse, run it twice for the same date, and check the row count doesn\'t change.',
      topics: {
        'ETL & ELT': ['ETL & ELT', 'Know when to transform data before loading it, and when it\'s enough to pick up only the changes.'],
        'Orkestrasi': ['Orchestration', 'Tools like Airflow take care of order, schedules, retries and filling in earlier days.'],
        'Idempotency': ['Idempotency', 'It means you can run the pipeline as often as you like and get the same result.'],
        'Change data capture': ['Change data capture', 'Changes are read from the database log, so the app\'s database isn\'t bothered by heavy queries.'],
        'Batch vs streaming': ['Batch vs streaming', 'Before you build streaming, ask whether they need the data this second or if tomorrow morning is fine.'],
      },
    },
    {
      title: 'Quality & governance',
      desc: 'Once a dashboard shows a wrong number, it takes people a long time to trust it again.',
      quest: 'Add tests to your pipeline, feed it broken data, and see if the alert fires before the dashboard goes wrong.',
      topics: {
        'Data quality test': ['Data quality tests', 'Check the basics, like unique IDs, required columns that are empty and data that arrives late.'],
        'Data contract': ['Data contracts', 'Agree on the shape of the data with whoever sends it, so a column doesn\'t get renamed on a Friday afternoon.'],
        'Privasi data': ['Data privacy', 'Personal data has to be masked and can\'t be kept forever. In Indonesia the law to read is UU PDP.'],
        'Lineage & dokumentasi': ['Lineage & documentation', 'It tells you which reports are affected when you change a column.'],
        'Kontrol akses': ['Access control', 'Control who can see certain rows or columns, especially salaries and customer data.'],
      },
    },
    {
      title: 'Scale & AI',
      quest: 'Process tens of millions of rows and compare the time and cost before and after you partition them.',
      topics: {
        'Spark': ['Spark', 'Once you get here, understand partitions, shuffles and why one task can take far longer than the others.'],
        'Optimasi biaya': ['Cutting costs', 'Partition your tables and pick only the columns you need, because SELECT * on a big table is expensive.'],
        'Kafka & streaming': ['Kafka & streaming', 'Meet topics, partitions, consumer groups and the reason a message can arrive twice.'],
        'Data untuk AI': ['Data for AI', 'You\'ll split documents, create embeddings and keep the index fresh when the documents change.'],
        'Cloud & CI/CD': ['Cloud & CI/CD', 'Keep data in object storage, manage access to it, and test pipelines before they go live.'],
      },
    },
  ],
  ai: {
    give: ['Drafting SQL and dbt models', 'Documenting columns', 'Translating SQL for another database'],
    keep: ['Agreeing on what each metric means', 'Making sure the numbers are right', 'Controlling access to personal data'],
  },
  boss: {
    title: 'From a raw API to a dashboard',
    desc: 'If your boss asks where a number comes from, you should be able to walk them back to the source.',
    req: [
      'A daily pipeline that is safe to rerun and can backfill',
      'A star schema with tested data',
      'An alert for late or broken data',
      'Every metric on the dashboard is explained',
    ],
  },
}
