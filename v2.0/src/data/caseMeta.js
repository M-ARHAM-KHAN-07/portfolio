/**
 * Presentation-only data for the cards and case studies. Every figure here
 * comes from the project entries in resume.js. Nothing is invented.
 */

/** The first three appear above the fold. */
export const projectOrder = [
  'clinical-fhir-assistant',
  'docchat-rag',
  'healthcare-fhir-platform',
  'aws-serverless',
  'kpi-audit',
  'ad-reconciliation',
  'data-orchestration',
  'cell-classification',
]

/** One headline metric per project, only where a real one exists. */
export const metrics = {
  'clinical-fhir-assistant': { value: '40 / 40 PHI-free', label: 'prompts checked: no patient identifiers ever reached the LLM' },
  'docchat-rag': { value: '13 / 13 faithful', label: 'answers verified against their sources by an LLM judge' },
  'healthcare-fhir-platform': { value: 'Privacy by design', label: 'validation, audit logging and de-identification built in' },
  'aws-serverless': { value: 'Mapped and hardened', label: 'a hidden Lambda estate, documented and secured' },
  'kpi-audit': { value: 'Trust restored', label: 'an executive KPI traced and rebuilt at the right grain' },
  'ad-reconciliation': { value: 'Drift caught early', label: 'before it ever reaches a client report' },
}

/** Architecture flow shown as a diagram on cards and at the top of each case study. */
export const flows = {
  'clinical-fhir-assistant': ['FHIR R4 + HL7 ADT', 'Encounters', 'Fact cards', 'Patient-scoped retrieval', 'PHI check', 'Cited answer + audit'],
  'docchat-rag': ['Documents', 'Chunk + embed', 'Chroma', 'Retrieve + guard', 'Answer + citations', 'LLM judge', 'MCP tools'],
  'healthcare-fhir-platform': ['FHIR REST API', 'FastAPI extract + validate', 'S3 raw', 'Airflow + dbt', 'Curated warehouse'],
  'aws-serverless': ['Inbound email', 'S3 trigger', 'Lambda parse', 'RDS PostgreSQL in private VPC'],
  'kpi-audit': ['Source exports', 'BigQuery', 'De-duplicated CTEs', 'Metabase'],
  'ad-reconciliation': ['Ad-platform exports', 'Warehouse tables', 'Row-level diff', 'Audit report'],
  'data-orchestration': ['Raw data', 'dbt staging', 'dbt intermediate', 'dbt marts'],
  'cell-classification': ['Cell images', 'Augmentation', 'MobileNet, InceptionV3, Siamese', 'Classification'],
}

/** One-line card summaries. */
export const blurbs = {
  'clinical-fhir-assistant': 'Ask a FHIR patient record questions in plain English: cited answers, live HL7 ADT admissions, and no identifiers sent to the LLM.',
  'docchat-rag': 'A chatbot that answers only from your documents, cites its sources, and fact-checks itself with a second model.',
  'healthcare-fhir-platform': 'Privacy-first ingestion that turns paginated FHIR APIs into clean, auditable warehouse data.',
  'aws-serverless': 'Recovered the hidden architecture of an undocumented Lambda estate, then rebuilt and hardened it behind a private network.',
  'kpi-audit': 'Hunted an absurd executive metric down to a join fan-out and restored a figure leadership could trust.',
  'ad-reconciliation': 'Continuous reconciliation that catches drift between ad platforms and the warehouse before a client does.',
  'data-orchestration': 'Replaced brittle ad-hoc runs with layered dbt models and dependency-aware Airflow orchestration.',
  'cell-classification': 'Put transfer learning head to head with a Siamese network on blood-cell imagery.',
}

/** Category tint per project kind. */
export const categoryClass = {
  'Generative AI': 'cat-genai',
  'Healthcare Data': 'cat-healthcare',
  'Healthcare AI': 'cat-healthcare',
  'Cloud / Serverless': 'cat-cloud',
  'Data Quality': 'cat-quality',
}
