import { profile } from '../data/resume'
import PipelineField from './PipelineField'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="status mono rise-in" style={{ '--d': '0ms' }}>
          <span className="status-dot" aria-hidden="true" />
          Open to work · {profile.location}
        </p>
        <h1 className="hero-name">
          <span className="mask">
            <span className="rise" style={{ '--d': '90ms' }}>
              {profile.name}
            </span>
          </span>
        </h1>
        <PipelineField />
        <p className="hero-line rise-in" style={{ '--d': '260ms' }}>
          Data & AI engineer. I build healthcare data pipelines, AWS workflows and LLM tools that cite their sources.
        </p>
      </div>
    </section>
  )
}
