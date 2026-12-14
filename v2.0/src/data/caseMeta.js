/**
 * Presentation-only data for the cards and case studies. Every figure here
 * comes from the project entries in resume.js. Nothing is invented.
 */

/** The first three appear above the fold. */
export const projectOrder = [
  'clinical-fhir-assistant',
  'lab-report-fhir',
  'f1-pit-wall',
  'docchat-rag',
  'healthcare-fhir-platform',
  'aws-serverless',
  'clinic-analytics',
  'cottoniq',
  'kpi-audit',
  'ad-reconciliation',
  'cell-classification',
  'odd-one-out',
]

/** One headline metric per project, only where a real one exists. */
export const metrics = {
  'clinical-fhir-assistant': { value: '40 / 40 PHI-free', label: 'prompts checked: no patient identifiers ever reached the LLM' },
  'lab-report-fhir': { value: '16 / 16 misreads caught', label: 'every model mistake sent to review, 0% false alarms' },
  'f1-pit-wall': { value: '92.5% text-to-SQL', label: '37 of 40 questions match reference SQL; 8 of 8 attacks blocked' },
  'docchat-rag': { value: '13 / 13 faithful', label: 'answers verified against their sources by an LLM judge' },
  'healthcare-fhir-platform': { value: 'Privacy by design', label: 'validation, encryption, least-privilege access and audit logging built in' },
  'aws-serverless': { value: 'Mapped and hardened', label: 'a hidden Lambda estate, documented and secured' },
  'kpi-audit': { value: 'Trust restored', label: 'an executive KPI traced and rebuilt at the right grain' },
  'clinic-analytics': { value: '50+ clinics, 6 sources', label: 'unified into one Azure PostgreSQL warehouse' },
  'cottoniq': { value: 'PDFs back to 2006', label: 'five report layouts parsed with no per-file setup' },
  'ad-reconciliation': { value: 'Drift caught early', label: 'before it ever reaches a client report' },
}

/** Architecture flow shown as a diagram on cards and at the top of each case study. */
export const flows = {
  'clinical-fhir-assistant': ['FHIR R4 + HL7 ADT', 'Encounters', 'Fact cards', 'Patient-scoped retrieval', 'PHI check', 'Cited answer + audit'],
  'lab-report-fhir': ['Photo / scan / fax', 'Vision LLM transcribes', 'LOINC + UCUM checks', 'Human review', 'FHIR R4 Bundle'],
  'f1-pit-wall': ['OpenF1 + Jolpica APIs', 'Incremental DuckDB loads', 'Marts + quality checks', 'Tyre models + simulator', 'Guarded text-to-SQL', 'Checked AI debriefs'],
  'docchat-rag': ['Documents', 'Chunk + embed', 'Chroma', 'Retrieve + guard', 'Answer + citations', 'LLM judge', 'MCP tools'],
  'healthcare-fhir-platform': ['FHIR API + ADT + EBO', 'FastAPI extract + validate', 'Retries + incremental loads', 'Encrypted S3', 'Audited access'],
  'aws-serverless': ['Inbound email', 'S3 trigger', 'Lambda parse', 'RDS PostgreSQL in private VPC'],
  'kpi-audit': ['Source exports', 'BigQuery', 'De-duplicated CTEs', 'Metabase'],
  'ad-reconciliation': ['Ad-platform exports', 'Warehouse tables', 'Row-level diff', 'Audit report'],
  'clinic-analytics': ['Ads, finance + patient data', 'Fivetran + Python ETL', 'Clinic name mapping', 'PostgreSQL on Azure', 'Dashboards'],
  'cottoniq': ['Web, PDF + CFTC sources', 'Selenium + PDF parsing', 'Staging', 'PostgreSQL on AWS RDS'],
  'odd-one-out': ['Puzzle packs', 'Seeded daily runs', 'Game engine', 'Offline PWA'],
  'cell-classification': ['Cell images', 'Augmentation', 'MobileNet, InceptionV3, Siamese', 'Classification'],
}

/** One-line card summaries. */
export const blurbs = {
  'clinical-fhir-assistant': 'Ask a FHIR patient record questions in plain English: cited answers, live HL7 ADT admissions, and no identifiers sent to the LLM.',
  'lab-report-fhir': 'A photo or fax of a lab report becomes coded FHIR data, and every misread goes to a person, not the database.',
  'f1-pit-wall': 'A Formula 1 warehouse with tyre models, a pit-strategy simulator and an AI race engineer whose SQL and claims are checked.',
  'docchat-rag': 'A chatbot that answers only from your documents, cites its sources, and fact-checks itself with a second model.',
  'healthcare-fhir-platform': 'Privacy-first ingestion that brings FHIR APIs, HL7 ADT events and EBO reports together into validated, auditable data.',
  'aws-serverless': 'Recovered the hidden architecture of an undocumented Lambda estate, then rebuilt and hardened it behind a private network.',
  'kpi-audit': 'Hunted an absurd executive metric down to a join fan-out and restored a figure leadership could trust.',
  'ad-reconciliation': 'Continuous reconciliation that catches drift between ad platforms and the warehouse before a client does.',
  'clinic-analytics': 'One Azure PostgreSQL warehouse for a 50+ clinic dental chain, unifying ads, finance and patient data.',
  'cottoniq': 'Daily ingestion of cotton market data from a JS web platform, 20 years of PDFs and CFTC reports.',
  'odd-one-out': 'A daily puzzle game: four items share a rule, find the one that does not.',
  'cell-classification': 'Put transfer learning head to head with a Siamese network on blood-cell imagery.',
}

/** Category tint per project kind. */
export const categoryClass = {
  'Generative AI': 'cat-genai',
  'Data & AI': 'cat-genai',
  'Healthcare Data': 'cat-healthcare',
  'Healthcare AI': 'cat-healthcare',
  'Cloud / Serverless': 'cat-cloud',
  'Data Quality': 'cat-quality',
  'Data Pipeline': 'cat-cloud',
  'Side Project': 'cat-play',
}
