/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update the portfolio; components read from it directly.
 *
 * Factual rule: everything here traces back to the resume or prior portfolio
 * content. Do not add companies, clients, metrics or results that are not real.
 */

export const profile = {
  name: 'Muhammad Arham Khan',
  role: 'Associate Data Engineer',
  location: 'Lahore, Pakistan',
  email: 'marhamkhan43@gmail.com',
  phone: '+92 330 421 2884',
  github: 'https://github.com/M-ARHAM-KHAN-07',
  githubHandle: 'M-ARHAM-KHAN-07',
  linkedin: 'https://www.linkedin.com/in/arham-khan7',
  linkedinHandle: 'arham-khan7',
  resume: 'resume.pdf',
  tagline: 'Healthcare data workflows and AWS platforms, built with reliability, privacy and clear lineage in mind.',
  summary:
    'Data Engineer specializing in ETL/ELT pipeline design, cloud data warehousing and BI reporting for enterprise clients.',
  heroStack: ['Python', 'SQL', 'AWS', 'BigQuery', 'HL7 FHIR', 'RAG / LLMs'],
}

/** Animated counters. Numeric values so the counter can tween to them. */
export const stats = [
  {
    value: 85.6,
    suffix: '%',
    decimals: 1,
    label: 'Delivery KPI corrected',
    context: 'was reporting 4,032%',
  },
  {
    value: 17,
    label: 'Undocumented Lambdas mapped',
    context: 'grouped into 7 pipelines',
  },
  {
    value: 2,
    prefix: '<',
    suffix: '%',
    label: 'Validation variance',
    context: 'exports vs. warehouse',
  },
  {
    value: 30,
    prefix: '~',
    suffix: '%',
    label: 'Manual reporting removed',
    context: 'Executive reporting view',
  },
]

export const about = {
  lead: 'I build the layer between raw source systems and the dashboard someone actually makes a decision on.',
  paragraphs: [
    'My day-to-day is ETL/ELT pipeline design, cloud data warehousing and BI reporting for enterprise clients: extracting from web APIs, healthcare feeds and ad platforms, validating and transforming with Python and SQL, and landing it somewhere trustworthy in BigQuery, PostgreSQL or S3.',
    'A lot of the work is forensic. Numbers arrive wrong, and someone has to trace a metric back through the dashboard, the query and the join grain until the cause is obvious. I like that part, and I build automated validation so the same fault does not resurface quietly.',
    'More recently I have been working further into AWS serverless architecture and AI services, which is pulling me toward Machine Learning Engineering. It reads as a continuation rather than a pivot: the same pipelines, with models as another consumer of well-modelled data.',
  ],
}

export const experience = [
  {
    id: 'dotlabs',
    company: 'DotLabs',
    site: 'dotlabs.ai',
    role: 'Data Engineer',
    current: true,
    blurb:
      'End-to-end delivery of ingestion, transformation and BI layers for a portfolio of enterprise clients.',
    highlights: [
      {
        text: 'Built and maintained Metabase BI dashboards for enterprise clients, writing complex SQL against BigQuery data warehouses, and root-caused a critical KPI aggregation bug that had inflated a core delivery metric to 4,032%.',
        metric: '4,032% to 85.6%',
      },
      {
        text: 'Architected a serverless AWS pipeline (SES to S3 to Lambda to Step Functions to ECS/Fargate to RDS) that ingests CSV attachments from inbound email, validates and transforms them in containerized jobs deployed via ECR, and loads results to RDS with automated status notifications.',
      },
      {
        text: 'Designed automated data-validation workflows reconciling ad-platform exports against warehouse output at daily and ad-set granularity, producing client-facing audit reports.',
        metric: 'within 2% accuracy',
      },
      {
        text: 'Built Power BI dashboards for an energy client, consolidating reporting into a single executive view.',
        metric: '~30% less manual reporting',
      },
      {
        text: 'Engineered end-to-end ETL pipelines from web APIs to AWS EC2, trained an XGBoost price-prediction model and delivered results through a Streamlit application.',
      },
      {
        text: 'Unified payment and product analytics sources into a warehouse with Looker Studio reporting.',
      },
      {
        text: 'Automated marketing and accounting data ingestion into cloud storage using Fivetran.',
      },
    ],
    stack: [
      'Python',
      'SQL',
      'BigQuery',
      'AWS Lambda',
      'Step Functions',
      'ECS/Fargate',
      'RDS',
      'Metabase',
      'Power BI',
      'Fivetran',
    ],
  },
  {
    id: 'askaan',
    company: 'Askaan Tech Labs',
    site: null,
    role: 'Data / AI Engineer Intern',
    current: false,
    blurb: 'Applied ML across the full modelling lifecycle, from raw data to deployed regressors.',
    highlights: [
      {
        text: 'Developed and deployed regression models (Linear Regression, Random Forest) with cross-validation, outperforming baseline benchmarks.',
      },
      {
        text: 'Performed end-to-end data preprocessing, including missing-value handling, outlier detection and standardization, to ensure model-ready inputs.',
      },
      {
        text: 'Conducted exploratory data analysis using statistical methods to drive feature engineering decisions.',
      },
    ],
    stack: ['Python', 'scikit-learn', 'Random Forest', 'EDA', 'Feature Engineering'],
  },
]

export const projects = [
  {
    id: 'docchat-rag',
    title: 'DocChat: RAG over Documents',
    client: null,
    kind: 'Generative AI',
    featured: true,
    summary:
      'A retrieval-augmented chatbot that answers only from uploaded PDFs, text and Markdown, cites the passages it used, and says "I don\'t know" instead of guessing.',
    problem:
      'LLMs answer fluently but can invent facts, and they know nothing about private documents. The goal was a document assistant where every answer can be traced to a source passage, and which refuses when the documents do not cover the question.',
    architecture: [
      'Ingestion pipeline: load PDF, TXT and Markdown, split into ~800-character chunks with overlap and heading-aware cuts, embed locally with MiniLM and store in Chroma',
      'Two hallucination guards: a cosine-distance threshold that skips the LLM entirely for off-topic questions, then a strict answer-from-context prompt',
      'Conversation memory by rewriting follow-up questions into standalone queries before retrieval',
      'LLM-as-judge: a larger model checks every claim in an answer against its sources',
      'Incremental indexing with SHA-256 content fingerprints, plus optional local OCR for scanned PDFs',
      'FastAPI endpoints for ingest, query, verify, sync and health, and a single-page chat UI showing latency and tokens per step',
      'MCP server exposing list, search and ask as read-only tools, so Claude and other AI assistants can query the same knowledge base',
      'Docker image with a public demo mode: uploads disabled, input capped and LLM calls rate-limited per visitor to protect the API quota',
    ],
    results: [
      '13/13 on retrieval hit rate, answer accuracy and judge-verified faithfulness on the evaluation set',
      '5/5 correct refusals on out-of-scope questions, including a same-topic trick question',
      'Evaluation surfaced a real chunking bug, a heading separated from its paragraph, fixed by cutting chunks before headings',
    ],
    learned:
      'Most of the work in a generative AI product sits around the model, not in it: retrieval quality, guardrails, evaluation and cost visibility decide whether answers can be trusted. A similarity threshold alone cannot separate vague in-scope questions from off-topic ones, so it works best as a coarse filter in front of a stricter model check.',
    stack: ['Python', 'FastAPI', 'Chroma', 'RAG', 'Embeddings', 'Groq / gpt-oss', 'LLM-as-judge', 'MCP', 'Docker'],
    repo: 'https://github.com/M-ARHAM-KHAN-07/docchat-rag',
    images: [
      {
        file: 'projects/docchat/conversation.webp',
        alt: 'DocChat answering a follow-up question with a citation, metrics, a judge verdict and the source passage',
        caption: 'A follow-up question rewritten into a standalone search, answered with a citation and verified by the judge model.',
      },
      {
        file: 'projects/docchat/refusal.webp',
        alt: 'DocChat replying that it does not know, with zero tokens used',
        caption: 'Out-of-scope question: no relevant passages, so the LLM is never called. Zero tokens spent.',
      },
      {
        file: 'projects/docchat/home.webp',
        alt: 'DocChat start screen with example questions and the indexed documents',
        caption: 'Start screen with the indexed knowledge base, drag-and-drop upload and example questions.',
      },
      {
        file: 'projects/docchat/api-docs.webp',
        alt: 'Auto-generated FastAPI documentation listing the DocChat endpoints',
        caption: 'Auto-generated API docs: the same pipeline is usable from any client, not only the UI.',
      },
    ],
  },
  {
    id: 'lab-report-fhir',
    title: 'Lab Report to FHIR',
    client: null,
    kind: 'Healthcare AI',
    featured: true,
    summary:
      'Turns a photo, scan or fax of a lab report into HL7 FHIR R4 Observations: a vision LLM transcribes, deterministic LOINC and UCUM checks catch misreads, and anything doubtful goes to a person before the result becomes final.',
    problem:
      'Lab results still arrive as paper, PDFs and faxes, and someone has to retype them before they are usable data. A vision model can read them, but a silently misread potassium value is worse than no value at all. The goal was extraction you can trust: every result either passes checks or is shown to a reviewer.',
    architecture: [
      'Vision LLM (Qwen via Groq) used only to transcribe names, values, units, ranges and flags exactly as printed, in a compact format that halves output tokens',
      'Catalog of 23 common tests with LOINC codes, UCUM units, name aliases, unit conversions and physiologically plausible ranges',
      'Deterministic checks decide confidence: unknown or fuzzy-matched tests, unrecognised or wrong units, implausible values, flags that contradict the printed range, missing or impossible dates',
      'SI reports converted to canonical UCUM units at the printed precision, with the original value kept in a note',
      'Review step: flagged rows are edited or confirmed and re-checked without another model call',
      'FHIR R4 transaction Bundle (Patient, DiagnosticReport, Observations) validated against the official models; pending rows stay preliminary',
    ],
    results: [
      '355 results from 40 synthetic reports across 3 lab layouts and clean, scanned and faxed images: 100% found, 95.2% fully correct, 100% LOINC mapping',
      '16/16 model misreads sent to review, with 0% false alarms on correct rows',
      'Found a real risk: the model silently "corrected" a misprinted value, which no check could see. Documented as a limitation',
    ],
    learned:
      'Let the model do the narrow job it is good at (reading) and keep judgement in code that can be tested. The most useful metric was not accuracy but how many of the model\'s mistakes the checks caught before they became data.',
    stack: ['Python', 'FastAPI', 'Vision LLM', 'HL7 FHIR R4', 'LOINC', 'UCUM', 'Pillow', 'pypdfium2', 'Groq / Qwen'],
    repo: 'https://github.com/M-ARHAM-KHAN-07/lab-report-to-fhir',
    images: [
      {
        file: 'projects/lab-report/review.webp',
        alt: 'A lab report image next to its checked results, with two rows flagged for review',
        caption: 'Five results passed the checks; a misread unit and a test missing from the catalog wait for a reviewer.',
      },
      {
        file: 'projects/lab-report/si-units.webp',
        alt: 'An SI-unit lab report converted to mg/dL, with the printed values kept underneath',
        caption: 'SI units converted to canonical UCUM units at the printed precision, mapped to LOINC.',
      },
      {
        file: 'projects/lab-report/eval.webp',
        alt: 'Evaluation results: rows found, accuracy by image quality and the review safety net',
        caption: 'Evaluation on 40 synthetic reports: every model misread was sent to review.',
      },
      {
        file: 'projects/lab-report/fhir.webp',
        alt: 'FHIR transaction Bundle showing a LOINC-coded Observation',
        caption: 'The output: a FHIR R4 transaction Bundle, ready to POST to a FHIR server.',
      },
    ],
  },
  {
    id: 'f1-pit-wall',
    title: 'F1 Pit Wall',
    client: null,
    kind: 'Data & AI',
    featured: true,
    summary:
      'A Formula 1 data warehouse with an AI race engineer on top: two free APIs loaded incrementally into DuckDB, modelled and quality-checked, then used for tyre-degradation models, a pit-strategy simulator, guarded text-to-SQL and AI race debriefs that are checked against the data.',
    problem:
      'Public F1 timing data is rich but messy: cancelled races still listed, message formats that change between seasons, tyre stints split for no reason, laps missing at the source. The goal was a warehouse you can trust, and AI features on top that are measured, not just demoed.',
    architecture: [
      'Incremental ingestion from OpenF1 (2024-2026 laps, stints, pit stops, weather, race control) and Jolpica (every result since 2000) into a raw landing zone and DuckDB staging, one transaction per session so a crashed run resumes safely',
      'Marts for races, laps, stints and pit stops; laps flagged as neutralised (safety car, VSC, red flag) and clean, phantom stints merged by tyre-age continuity',
      'Data-quality checks after every build, including cross-source reconciliation of race winners',
      'Fuel-corrected tyre degradation per stint and a one- and two-stop strategy simulator with plausibility bounds',
      'Text-to-SQL agent with guardrails: parsed single SELECT, table allow-list, blocked functions, row cap, read-only connection with file access off, timeout',
      'AI debriefs written from computed facts, then checked: every number must be in the facts and every tyre strategy must match the stints',
    ],
    results: [
      'Text-to-SQL: 37/40 questions match hand-written reference SQL (92.5%); 8/8 attack prompts refused or blocked, API key never leaked',
      'Debriefs for all 24 races of 2025: 356/356 numbers grounded, 36/37 strategy claims correct',
      'Quality checks caught real source problems: cancelled 2026 races shifting round numbers, changed race-control wording, phantom pit stops, 45% of a race\'s laps missing upstream',
    ],
    learned:
      'Data-quality checks earn their keep on real data: every failure on the first full build was a genuine problem, in the source or in my code. And an LLM that only gets computed facts still needs checking: the number check missed a wrong strategy claim, so a second, domain-specific check was added.',
    stack: ['Python', 'DuckDB', 'SQL', 'FastAPI', 'sqlglot', 'NumPy', 'LLM (gpt-oss-120b via Groq)', 'OpenF1', 'Jolpica F1', 'GitHub Actions'],
    repo: 'https://github.com/M-ARHAM-KHAN-07/f1-pit-wall',
    images: [
      {
        file: 'projects/f1-pit-wall/race.webp',
        alt: 'Tyre strategy of every driver in the 2025 Hungarian Grand Prix, with the result and a checked AI debrief',
        caption: 'Podium, every driver\'s tyre strategy, the classification and an AI debrief that passed both checks.',
      },
      {
        file: 'projects/f1-pit-wall/strategy.webp',
        alt: 'Strategy lab: tyre degradation by compound, simulated strategies and what the top five did',
        caption: 'Strategy: drag the sliders and the simulator re-runs; compare with what the top five did.',
      },
      {
        file: 'projects/f1-pit-wall/laps.webp',
        alt: 'Lap-time chart of four drivers on clean laps',
        caption: 'Clean racing laps only, so the lines show real pace and tyre wear.',
      },
      {
        file: 'projects/f1-pit-wall/evaluation.webp',
        alt: 'Data-quality checks and evaluation results',
        caption: 'Seven data-quality checks and the evaluation of every LLM feature.',
      },
    ],
  },
  {
    id: 'clinical-fhir-assistant',
    title: 'Clinical FHIR Assistant',
    client: null,
    kind: 'Healthcare AI',
    featured: true,
    summary:
      'Plain-English questions over a patient\'s HL7 FHIR R4 record, answered with citations to the exact FHIR resources, with HL7 v2 ADT feeds updating encounters live and no patient identifiers ever sent to the LLM.',
    problem:
      'Clinicians lose time hunting through records for a latest lab value, a current medication list or an admission history, and generic chatbots cannot be trusted with patient data. The goal was an assistant that answers only from the record, shows its sources, keeps identifiers away from external models, and logs every access.',
    architecture: [
      'Synthetic FHIR R4 patients (Patient, Condition, Observation, MedicationRequest, AllergyIntolerance, Encounter) with real SNOMED CT, LOINC and RxNorm codes',
      'HL7 v2 ADT parser: A01 admit, A02 transfer and A03 discharge messages become FHIR Encounters, matched by MRN (PID-3), with locations, times and ICD-10 diagnoses; out-of-order events are rejected',
      'Each resource becomes an identifier-free fact card embedded in Chroma; retrieval is always filtered to one patient, combining record-type filters with similarity search',
      'De-identification: names, MRN, phone, address and birth date are scrubbed from questions, and the outgoing prompt is checked and blocked on any leak',
      'Answers must cite resource IDs, which are verified to exist and belong to the patient; citations open the raw FHIR JSON',
      'Audit log of chart views, questions, resource reads and ADT messages; FHIR-style read and $everything endpoints',
    ],
    results: [
      '36/36 answer accuracy on medications, conditions, allergies, latest labs and an ADT-built hospital stay',
      '4/4 correct "I don\'t know" answers, 40/40 valid same-patient citations, and 40/40 prompts free of patient identifiers',
      'Expected answers are derived from the FHIR data itself; evaluation surfaced and fixed a citation-format bug',
    ],
    learned:
      'In healthcare the guardrails are the product: patient-scoped retrieval, a hard identifier check before any external call, verifiable citations and an audit trail matter more than the model. Bridging HL7 v2 events into FHIR resources is where messaging and modern APIs meet.',
    stack: ['Python', 'FastAPI', 'HL7 FHIR R4', 'HL7 v2 ADT', 'RAG', 'Chroma', 'SQLite', 'De-identification', 'Groq / gpt-oss'],
    repo: 'https://github.com/M-ARHAM-KHAN-07/clinical-fhir-assistant',
    images: [
      {
        file: 'projects/fhir/ask.webp',
        alt: 'Clinical FHIR Assistant answering a lab-trend question with citations to FHIR Observations',
        caption: 'A lab-trend question answered from FHIR Observations, each value cited. The patient name in the question was removed before the LLM call.',
      },
      {
        file: 'projects/fhir/deid.webp',
        alt: 'The de-identified prompt sent to the LLM, with the name and MRN replaced by placeholders',
        caption: 'What the LLM actually saw: [NAME] and [MRN] placeholders, and facts that carry only sex and age.',
      },
      {
        file: 'projects/fhir/adt.webp',
        alt: 'A patient shown as admitted to the emergency department after an HL7 ADT A01 message',
        caption: 'An HL7 v2 ADT^A01 message created an in-progress Encounter; the assistant answers from it immediately.',
      },
      {
        file: 'projects/fhir/audit.webp',
        alt: 'Audit log listing chart views, questions and ADT messages',
        caption: 'Every chart view, question, resource read and ADT message is logged with user, time and resources.',
      },
    ],
  },
  {
    id: 'healthcare-fhir-platform',
    title: 'Healthcare FHIR Data Platform',
    client: 'Payer / provider workflows',
    kind: 'Healthcare Data',
    featured: true,
    priority: 1,
    summary:
      'An IEHP-oriented payer/provider data platform combining HL7 FHIR REST APIs, HL7 ADT admit/discharge/transfer events and EBO report data, with validated extraction and incremental loads to S3.',
    problem:
      'Healthcare data arrives from several directions at once: paginated FHIR APIs with varying schemas, ADT event messages and emailed EBO report files. Each needs careful validation, traceable processing and privacy-aware handling before it can be trusted.',
    architecture: [
      'HL7 FHIR REST ingestion for Patient, Encounter, Observation, Coverage and Claim resources',
      'HL7 ADT (admit, discharge, transfer) event data alongside the FHIR resources',
      'EBO report data from the serverless CSV ingestion pipeline (SES, S3, Lambda, Step Functions)',
      'A FastAPI service for paginated FHIR extraction with schema validation, retries and incremental loads to S3',
      'HIPAA-aligned safeguards: least-privilege IAM, encryption in transit and at rest, secrets isolation and audit logging',
    ],
    results: [
      'A repeatable path from three healthcare sources to validated, incrementally loaded data',
      'Privacy safeguards designed into access, storage and processing steps',
    ],
    learned:
      'Healthcare pipelines need privacy and auditability built into their data contracts and operational design, alongside reliable extraction. Every source speaks a different dialect, so validation at the edge matters more than anything downstream.',
    stack: ['HL7 FHIR', 'HL7 ADT', 'EBO reports', 'AWS', 'Python', 'FastAPI', 'S3', 'IAM'],
    images: [
      {
        file: 'projects/fhir-platform/architecture.webp',
        alt: 'Architecture of the healthcare data platform: FHIR API, ADT events and EBO reports flowing through validated extraction into encrypted S3',
        caption: 'Architecture overview. The client code is private, so this diagram stands in for screenshots.',
      },
    ],
  },
  {
    id: 'aws-serverless',
    title: 'AWS Serverless Pipeline Engineering',
    client: null,
    kind: 'Cloud / Serverless',
    featured: true,
    priority: 2,
    summary:
      'Audited a production Lambda codebase of 17 undocumented functions into 7 logical pipelines, then rebuilt two of them from scratch in an isolated sandbox, including full VPC hardening.',
    problem:
      'A production AWS Lambda codebase had grown to 17 function directories with no organizational structure and no documentation of which AWS services or data flows each one depended on. Nothing described how the pieces fit together.',
    architecture: [
      'Mapped 17 Lambdas onto 7 logical pipelines by static analysis of imports, environment variables and cross-service calls, without altering any source code',
      'Email ingestion rebuild: S3-triggered Lambdas parse inbound MIME messages, route CSV attachments by filename pattern and load them into PostgreSQL on RDS',
      'Packaged the pure-Python pg8000 driver as a custom deployment bundle, avoiding compiled dependencies and Lambda Layers entirely',
      'VPC hardening: RDS moved off the public internet behind scoped security groups, a Gateway endpoint for S3 and an Interface endpoint for Secrets Manager with private DNS',
      'Call-notes rebuild: DynamoDB Streams as the state tracker driving four chained Lambdas through Transcribe, Bedrock and SES',
      'Designed for graceful degradation when Transcribe proved unavailable in-region, substituting stand-in data in the exact output format to keep every downstream contract intact',
    ],
    results: [
      'Seven documented pipelines recovered from an undocumented codebase: email ingestion, payroll ETL, clinical data reporting, telephony and call processing, financial reporting, spreadsheet sync and a third-party cost-optimization module',
      'Both sandbox pipelines verified end to end, including a live database client connection after the network hardening',
      'Traced a silent, output-free VPC timeout to a single missing Gateway endpoint route table association using timing instrumentation rather than guesswork',
      'Database credentials rotated through Secrets Manager instead of being hardcoded',
    ],
    learned:
      'Gateway and Interface VPC endpoints gate access by entirely different mechanisms, so a security group rule cannot fix a routing problem. More broadly: telling a code bug apart from a configuration, regional or account-level constraint is its own diagnostic skill, and instrumenting the timing of each network call beats guessing at rules.',
    stack: [
      'AWS Lambda',
      'S3',
      'RDS PostgreSQL',
      'DynamoDB Streams',
      'VPC',
      'Secrets Manager',
      'Amazon Bedrock',
      'Transcribe',
      'SES',
      'Python / boto3',
    ],
  },
  {
    id: 'kpi-audit',
    title: 'KPI Integrity Audit',
    client: 'Metabase & BigQuery',
    kind: 'Data Quality',
    featured: true,
    summary:
      'A core delivery metric was reporting 4,032% on an executive dashboard. Traced the fault to the aggregation grain and rebuilt the metric correctly.',
    problem:
      'An executive-facing Metabase dashboard was showing a core delivery metric at 4,032%, a figure that was obviously wrong but whose cause sat somewhere across the dashboard question, the underlying SQL and the BigQuery data model.',
    architecture: [
      'Worked back through the Metabase question, the underlying SQL and the BigQuery aggregation grain',
      'Isolated fan-out from a many-to-many join that was inflating the numerator',
      'Rewrote the aggregation at the correct grain using de-duplicated CTEs',
      'Back-tested the corrected output against raw source exports',
    ],
    results: [
      'Metric corrected from 4,032% to an accurate 85.6%',
      'Executive reporting restored to a trustworthy figure',
    ],
    learned:
      'A metric that is visibly absurd is the lucky case. The same join fan-out producing a plausible-looking number is the one that quietly misleads a decision, which is what pushed me toward building validation as a standing process rather than a one-off fix.',
    stack: ['BigQuery', 'SQL', 'Metabase', 'Data Modelling'],
  },
  {
    id: 'ad-reconciliation',
    title: 'Ad-Spend Reconciliation Framework',
    client: null,
    kind: 'Pipeline / QA',
    featured: true,
    summary:
      'Automated reconciliation comparing ad-platform exports against warehouse output at daily and ad-set granularity, with a client-facing audit report on every run.',
    problem:
      'Warehouse output and the numbers in the ad platforms could drift apart without anyone noticing until a client questioned a report. There was no systematic check that the two agreed.',
    architecture: [
      'Scheduled extraction of ad-platform exports alongside the corresponding warehouse tables',
      'Row-level diffing at daily and ad-set granularity with tolerance thresholds',
      'Automated generation of client-facing audit reports on every run',
    ],
    results: [
      'Consistent accuracy within 2% between platform exports and warehouse output',
      'Drift surfaced before it reached client reporting rather than after',
    ],
    stack: ['Python', 'SQL', 'BigQuery', 'Data Validation'],
  },
  {
    id: 'executive-reporting',
    title: 'Executive Power BI Reporting',
    client: null,
    kind: 'BI & Analytics',
    featured: false,
    summary:
      'Consolidated 5+ separate KPI streams for an oil company into a single executive Power BI view.',
    problem:
      'Executive reporting for an oil company was assembled by hand from more than five separate KPI streams, making the reporting cycle slow and repetitive.',
    architecture: [
      'Unified data model spanning 5+ KPI sources',
      'A single executive-level reporting surface in Power BI',
    ],
    results: [
      '5+ KPI streams consolidated into one executive view',
      'Approximately 30% reduction in manual reporting effort',
    ],
    stack: ['Power BI', 'SQL', 'Data Modelling'],
  },
  {
    id: 'product-analytics',
    title: 'Unified Product Analytics Warehouse',
    client: null,
    kind: 'Data Platform',
    featured: false,
    summary:
      'Integrated Stripe, RevenueCat, Amplitude and BigQuery into one warehouse, surfaced through a real-time Looker Studio dashboard.',
    problem:
      'Revenue and product engagement data lived in four separate systems, so no single place answered how the product was actually performing.',
    architecture: [
      'Multi-source ingestion from Stripe, RevenueCat and Amplitude into a unified warehouse schema',
      'A real-time Looker Studio reporting layer on top of BigQuery',
    ],
    results: ['A single real-time view of revenue and product engagement'],
    stack: ['BigQuery', 'Stripe', 'RevenueCat', 'Amplitude', 'Looker Studio'],
  },
  {
    id: 'source-ingestion',
    title: 'Multi-Source Ingestion Automation',
    client: null,
    kind: 'Pipeline / QA',
    featured: false,
    summary:
      'Automated ingestion from Facebook/Google Ads and QuickBooks into S3/Blob storage with Fivetran, removing manual data entry entirely.',
    problem:
      'Marketing and accounting data was being entered by hand from Facebook Ads, Google Ads and QuickBooks, which is slow and a reliable source of transcription errors.',
    architecture: [
      'Fivetran connectors for Facebook Ads, Google Ads and QuickBooks',
      'Automated landing into S3 and Blob storage on a managed schedule',
    ],
    results: ['Manual data entry eliminated for the ingested sources'],
    stack: ['Fivetran', 'AWS S3', 'Azure Blob Storage', 'Facebook Ads', 'Google Ads', 'QuickBooks'],
  },
  {
    id: 'price-prediction',
    title: 'Price Prediction ETL and Model Delivery',
    client: null,
    kind: 'Machine Learning',
    featured: false,
    summary:
      'End-to-end ETL from web APIs to AWS EC2, an XGBoost price-prediction model trained on the result, delivered through a Streamlit application.',
    problem:
      'Price prediction needed both a reliable feed of source data and a way for non-engineers to actually interact with the model output.',
    architecture: [
      'End-to-end ETL pipelines pulling from web APIs into AWS EC2',
      'XGBoost model trained for price prediction on the ingested data',
      'Streamlit application as the delivery surface for model results',
    ],
    results: ['Model results delivered to users through a working Streamlit application'],
    stack: ['Python', 'XGBoost', 'AWS EC2', 'Streamlit', 'REST APIs'],
  },
  {
    id: 'cell-classification',
    title: 'Blood Cell Classification',
    client: null,
    kind: 'Machine Learning',
    featured: true,
    priority: 3,
    summary:
      'A computer-vision project exploring deep-learning approaches to blood-cell image classification.',
    problem:
      'Classifying blood cell types from images, and establishing whether transfer learning or a similarity-based approach performed better on the task.',
    architecture: [
      'Transfer learning using MobileNet and InceptionV3 backbones',
      'A Siamese network for similarity-based classification',
      'Augmentation pipeline to address class balance',
    ],
    results: ['Compared transfer-learning and Siamese-network approaches for image classification'],
    stack: ['Python', 'TensorFlow', 'MobileNet', 'InceptionV3', 'Computer Vision'],
  },
  {
    id: 'clinic-analytics',
    title: 'Clinic Analytics Pipeline',
    client: '50+ clinic dental chain',
    kind: 'Healthcare Data',
    featured: true,
    summary:
      'A unified PostgreSQL warehouse on Azure for a 50+ clinic dental chain, consolidating Google Ads, Facebook Ads, QuickBooks, practice-management data, patient records and clinic targets for cross-clinic dashboards.',
    problem:
      'Marketing, finance and patient data lived in six disconnected systems, and the same clinic appeared under a different name in each one. Cross-clinic questions such as ad spend versus new patients could not be answered reliably.',
    architecture: [
      'Three Fivetran connectors configured from scratch (Google Ads, Facebook Ads, QuickBooks) alongside four custom Python ETL pipelines',
      'Watermark-based incremental sync from Fivetran schemas into the warehouse, with per-table conflict keys and upserts',
      'Daily practice-management API pipeline for new and lost patient counts, idempotent on re-runs',
      'Azure Blob CSV pipeline with fuzzy column matching across inconsistent clinic files, then archive-after-load',
      'Selenium pipeline for a patient-records portal with no API: JavaScript-driven date inputs, Excel export, staging then production',
      'A clinic name mapping table applied in every pipeline so each clinic appears once across all sources',
    ],
    results: [
      '50+ clinics unified into one warehouse from 6 sources',
      'Cross-source analysis made possible by resolving clinic names consistently at load time',
    ],
    learned:
      'Entity resolution is the quiet foundation of multi-source analytics: until "67th St Dental - NYC" and "67th Street Dental" are the same clinic, every dashboard is fragmented. Portals without APIs need defensive automation, including staging tables so a failed scrape never touches production data.',
    stack: ['Python', 'PostgreSQL', 'Azure', 'Fivetran', 'Selenium', 'Azure Blob', 'QuickBooks', 'pandas'],
    repo: 'https://github.com/M-ARHAM-KHAN-07/clinic-analytics-pipeline',
    live: { url: 'https://m-arham-khan-07.github.io/clinic-analytics-pipeline/', label: 'Project page' },
    images: [
      {
        file: 'projects/clinic/showcase.webp',
        alt: 'Clinic Analytics Pipeline project page showing 50+ clinics, 4 ETL pipelines, 3 Fivetran connectors and 1 Azure PostgreSQL warehouse',
        caption: 'Project page: 50+ clinics, 4 custom ETL pipelines and 3 Fivetran connectors feeding one Azure PostgreSQL warehouse.',
      },
    ],
  },
  {
    id: 'cottoniq',
    title: 'CottonIQ: Cotton Market Data Pipelines',
    client: 'Commodity market analytics',
    kind: 'Data Pipeline',
    featured: true,
    summary:
      'Automated ingestion of global cotton market data from a subscription web platform, market-report PDFs, CFTC positioning reports and futures open interest into PostgreSQL on AWS RDS.',
    problem:
      'Cotton market signals are spread across very different sources: a JavaScript-rendered data platform, PDF reports whose layout changed over almost two decades, and government report files with dozens of column-name variants. Analysts needed them in one database, refreshed daily.',
    architecture: [
      'Selenium jobs for the CCF data platform: authenticated sessions, ECharts data extracted through JavaScript, 70+ yarn price series upserted incrementally, Chrome-to-Firefox fallback on headless Ubuntu',
      'Adaptive Cotlook PDF parser that detects five report layouts going back to 2006 and extracts prices for 20+ cotton growths',
      'CFTC Commitments of Traders ingestion normalising 30+ column-name variants before bulk loading',
      'CT1 to CT6 futures open interest with holiday-aware First Notice Date calculation',
      'Staging-then-production loading and a shared job log table recording every run',
    ],
    results: [
      'Four source families loaded into one PostgreSQL database on a daily schedule',
      'PDF reports from 2006 onward parsed without per-file configuration',
    ],
    learned:
      'Scraped and parsed sources fail in new ways every month, so the pipeline has to expect it: layout detection instead of fixed positions, browser fallbacks, staging tables and a log row for every run.',
    stack: ['Python', 'Selenium', 'pdfplumber', 'PostgreSQL', 'AWS RDS', 'SQLAlchemy', 'pandas'],
    repo: 'https://github.com/M-ARHAM-KHAN-07/CottonIQ',
    live: { url: 'https://m-arham-khan-07.github.io/CottonIQ/', label: 'Project page' },
    images: [
      {
        file: 'projects/cottoniq/showcase.webp',
        alt: 'CottonIQ project page listing its data sources and system components',
        caption: 'Project page: the data sources and components of the platform.',
      },
    ],
  },
  {
    id: 'odd-one-out',
    title: 'Odd One Out: Daily Puzzle Game',
    client: 'Vanilla JS web app',
    kind: 'Side Project',
    featured: true,
    summary:
      'A daily puzzle game: five items, four share a hidden rule, find the one that does not before the clock runs out. Four puzzle segments, an archive, endless mode, streaks and badges.',
    problem:
      'A side project to build a complete, polished product end to end: game design, difficulty tuning, a large puzzle set, offline support and tests, with no framework or build step.',
    architecture: [
      'Vanilla JavaScript game engine with seeded daily runs, so everyone gets the same puzzles on the same day',
      'Puzzle packs across Pictures, Words, Numbers and Wordplay, with five difficulty tiers and timers that scale with difficulty',
      'Scoring with speed bonuses, typo-tolerant rule guessing, hints, streaks, ranks and 16 badges',
      'Installable progressive web app with a service worker for offline play',
      'Automated puzzle validation and end-to-end browser tests',
    ],
    results: ['Live and playable on GitHub Pages, on desktop and mobile'],
    learned:
      'Shipping a product people actually use is mostly the last 20%: tuning difficulty, handling edge cases like reloading mid-round, and testing the content itself, not just the code.',
    stack: ['JavaScript', 'HTML', 'CSS', 'PWA', 'Service Worker'],
    repo: 'https://github.com/M-ARHAM-KHAN-07/odd-one-out',
    live: { url: 'https://m-arham-khan-07.github.io/odd-one-out/', label: 'Play the game' },
    images: [
      {
        file: 'projects/odd-one-out/home.webp',
        alt: 'Odd One Out home screen with Pictures, Words, Numbers and Wordplay segments',
        caption: 'Home screen: four daily segments, plus Endless, Archive and Stats.',
      },
    ],
  },
]

/**
 * Toolkit visualisation. Deliberately presented as a map of tools across pipeline
 * stages, NOT as a single production architecture.
 */
export const architectureLayers = [
  {
    stage: 'Sources',
    caption: 'Where the data comes from',
    nodes: [
      { name: 'Web APIs', note: 'Extracted into ETL pipelines landing on AWS EC2.' },
      {
        name: 'Facebook / Google Ads',
        note: 'Ad-platform exports ingested via Fivetran and reconciled against warehouse output.',
      },
      { name: 'Stripe', note: 'Revenue data integrated into a unified warehouse.' },
      { name: 'RevenueCat', note: 'Subscription data unified alongside Stripe and Amplitude.' },
      { name: 'Amplitude', note: 'Product engagement events joined into a warehouse.' },
      { name: 'QuickBooks', note: 'Accounting data automated into cloud storage.' },
      { name: 'Inbound Email', note: 'CSV attachments arriving over SES as a pipeline trigger.' },
    ],
  },
  {
    stage: 'Ingestion',
    caption: 'Getting it in, reliably',
    nodes: [
      { name: 'Fivetran', note: 'Managed connectors replacing manual data entry.' },
      {
        name: 'AWS Lambda',
        note: 'S3-triggered functions parsing MIME email, routing CSVs and loading RDS.',
      },
      {
        name: 'Step Functions',
        note: 'Coordinating stages of the serverless email ingestion pipeline.',
      },
      {
        name: 'ECS / Fargate',
        note: 'Containerized validation and transformation jobs deployed via ECR.',
      },
      { name: 'Python / boto3', note: 'The glue for custom extraction and AWS service integration.' },
      { name: 'Zapier', note: 'Lightweight automation between SaaS tools.' },
    ],
  },
  {
    stage: 'Transformation',
    caption: 'Making it trustworthy',
    nodes: [
      {
        name: 'SQL',
        note: 'Complex warehouse SQL, including rebuilding a KPI at the correct grain.',
      },
      {
        name: 'Data Validation',
        note: 'Row-level reconciliation of ad exports against warehouse output.',
      },
    ],
  },
  {
    stage: 'Storage',
    caption: 'Where it lands',
    nodes: [
      {
        name: 'BigQuery',
        note: 'Primary warehouse behind Metabase dashboards and client reporting.',
      },
      {
        name: 'PostgreSQL / RDS',
        note: 'Target for the email ingestion pipeline, hardened behind a private VPC.',
      },
      {
        name: 'DynamoDB',
        note: 'Streams-backed state tracker driving the call-notes pipeline.',
      },
      { name: 'AWS S3', note: 'Landing zone for email attachments and multi-source ingestion.' },
      { name: 'MySQL / MariaDB', note: 'Relational sources and targets across client systems.' },
    ],
  },
  {
    stage: 'Search & AI',
    caption: 'Beyond the warehouse',
    nodes: [
      {
        name: 'OpenSearch',
        note: 'Search and log analytics engine within my data-engineering toolkit.',
      },
      { name: 'Amazon Bedrock', note: 'Claude models drafting call summary notes from transcripts.' },
      {
        name: 'Amazon Transcribe',
        note: 'Speech-to-text stage in the event-driven call-notes pipeline.',
      },
      { name: 'XGBoost', note: 'Price-prediction model trained on API-sourced data.' },
    ],
  },
  {
    stage: 'Delivery',
    caption: 'What people actually open',
    nodes: [
      {
        name: 'Metabase',
        note: 'Client-facing BI dashboards backed by complex SQL against BigQuery.',
      },
      { name: 'Power BI', note: 'Consolidated executive reporting.' },
      { name: 'Looker Studio', note: 'Revenue and engagement analytics.' },
      { name: 'Streamlit', note: 'Delivery surface for XGBoost price-prediction results.' },
      { name: 'Qlik', note: 'BI and analytics tooling.' },
      { name: 'Mixpanel', note: 'Product analytics and KPI reporting.' },
    ],
  },
]

export const stackGroups = [
  {
    title: 'Languages',
    items: [
      { name: 'Python', note: 'Primary language for ETL, AWS Lambda functions and model work.' },
      { name: 'SQL', note: 'Warehouse modelling, complex analytical queries and KPI correction.' },
      { name: 'Node.js', note: 'Service and API development.' },
      { name: 'HTML / CSS', note: 'Front-end fundamentals for delivery surfaces.' },
    ],
  },
  {
    title: 'Data & Storage',
    items: [
      { name: 'BigQuery', note: 'Cloud warehouse behind Metabase and client BI reporting.' },
      { name: 'PostgreSQL', note: 'RDS target for the serverless email ingestion pipeline.' },
      { name: 'MySQL / MariaDB', note: 'Relational databases across client systems.' },
      { name: 'DynamoDB', note: 'Streams-driven state tracking for event-driven pipelines.' },
      { name: 'OpenSearch', note: 'Search and log analytics engine.' },
      { name: 'Data Warehousing', note: 'Dimensional modelling and warehouse design.' },
    ],
  },
  {
    title: 'Pipelines & Integration',
    items: [
      { name: 'HL7 FHIR & ADT', note: 'FHIR REST resources and HL7 v2 admit, discharge and transfer events.' },
      {
        name: 'ETL / ELT Design',
        note: 'End-to-end pipeline design from source API to reporting layer.',
      },
      { name: 'Fivetran', note: 'Managed multi-source ingestion into S3 and Blob storage.' },
      { name: 'Zapier', note: 'Lightweight automation between SaaS tools.' },
      {
        name: 'Data Validation & QA',
        note: 'Automated reconciliation and client-facing audit reporting.',
      },
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    items: [
      {
        name: 'AWS Lambda',
        note: 'Event-driven functions across email ingestion and call processing.',
      },
      { name: 'Step Functions', note: 'Orchestration across stages of a serverless AWS pipeline.' },
      { name: 'ECS / Fargate', note: 'Containerized transformation jobs deployed through ECR.' },
      { name: 'AWS S3', note: 'Object storage and event source for triggered pipelines.' },
      { name: 'AWS RDS', note: 'Managed PostgreSQL, hardened behind a private VPC.' },
      { name: 'AWS EC2', note: 'Compute for ETL pipelines feeding model training.' },
      { name: 'Amazon SES', note: 'Inbound email ingestion and outbound status notifications.' },
      {
        name: 'VPC & Security Groups',
        note: 'Private networking, endpoint routing and least-exposure design.',
      },
      { name: 'Secrets Manager', note: 'Credential rotation in place of hardcoded secrets.' },
      { name: 'Docker', note: 'Containerizing jobs and services for consistent deployment.' },
    ],
  },
  {
    title: 'BI & Analytics',
    items: [
      { name: 'Metabase', note: 'Client-facing dashboards over BigQuery.' },
      { name: 'Power BI', note: 'Executive reporting consolidation.' },
      { name: 'Looker Studio', note: 'Analytics dashboards.' },
      { name: 'Streamlit', note: 'Lightweight delivery of model output to end users.' },
      { name: 'Qlik', note: 'BI and analytics tooling.' },
      { name: 'Mixpanel', note: 'Product analytics and KPI reporting.' },
    ],
  },
  {
    title: 'AI & Machine Learning',
    items: [
      { name: 'Amazon Bedrock', note: 'Claude models generating summary notes inside a pipeline.' },
      { name: 'Amazon Transcribe', note: 'Speech-to-text as an event-driven pipeline stage.' },
      { name: 'XGBoost', note: 'Gradient-boosted model for price prediction.' },
      { name: 'Random Forest', note: 'Cross-validated regression outperforming baselines.' },
      { name: 'Regression', note: 'Linear and ensemble regression modelling.' },
      { name: 'Feature Engineering', note: 'EDA-driven feature decisions and preprocessing.' },
      {
        name: 'Computer Vision',
        note: 'MobileNet, InceptionV3 and Siamese networks for cell classification.',
      },
      { name: 'NLP', note: 'Text processing within data and AI workflows.' },
    ],
  },
]

export const exploring = [
  {
    name: 'Terraform / Infrastructure as Code',
    note: 'Rebuilding pipelines I first built by hand as reviewable, reproducible code, starting with the serverless email ingestion stack.',
  },
  {
    name: 'Machine Learning Engineering',
    note: 'Moving from delivering data for models to owning the models themselves.',
  },
  {
    name: 'MLOps',
    note: 'Applying the orchestration and validation discipline of data engineering to model lifecycles.',
  },
  {
    name: 'LLM Applications',
    note: 'Building on the Bedrock integration work from the call-notes pipeline.',
  },
  { name: 'RAG', note: 'Retrieval over warehouse and metadata corpora as a grounding layer.' },
  { name: 'Scalable Data Systems', note: 'Distributed processing and streaming beyond batch ETL.' },
]

export const education = {
  school: 'University of Central Punjab',
  degree: 'B.S. Computer Science',
  gpa: '3.74 / 4.0',
  coursework: [
    'Machine Learning',
    'Deep Learning',
    'Data Science',
    'Databases',
    'Big Data Analysis',
    'Probability & Statistics',
  ],
}

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
]
