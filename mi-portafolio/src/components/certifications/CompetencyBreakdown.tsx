import { Icon } from '@iconify/react'
import type { CertificationCompetency } from '../../types/certification'

interface CompetencyBreakdownProps {
  readonly competencies: readonly CertificationCompetency[]
}

export default function CompetencyBreakdown({
  competencies,
}: CompetencyBreakdownProps) {
  if (competencies.length === 0) {
    return null
  }

  return (
    <div className="modal-section">
      <h4 className="modal-section-title">
        <Icon icon="mdi:book-education-outline" className="modal-section-icon" />
        Competencias y Resultados de Aprendizaje
      </h4>
      <div className="certification-competency-list">
        {competencies.map((competency) => (
          <article key={competency.name} className="certification-competency-item">
            <div className="certification-competency-item__head">
              <h5>{competency.name}</h5>
              <div className="certification-competency-item__meta">
                <span className="modal-tech-badge">{competency.hours} h</span>
                <span className="modal-tech-badge">
                  Eval. {competency.evaluation.toFixed(1)}
                </span>
              </div>
            </div>
            <ul className="modal-feature-list">
              {competency.learningOutcomes.map((outcome) => (
                <li key={outcome} className="modal-feature-item">
                  <span className="modal-feature-dot">•</span>
                  <p>{outcome}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}
