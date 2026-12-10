import { Icon } from '@iconify/react'
import { CERTIFICATION_CATEGORY_META } from '../../services/certificationService'
import type { CertificationCardSummary } from '../../types/certification'

interface CertificationCardProps {
  readonly certification: CertificationCardSummary
  readonly onSelect: (id: string) => void
  readonly animationIndex?: number
}

export default function CertificationCard({
  certification,
  onSelect,
  animationIndex = 0,
}: CertificationCardProps) {
  const categoryMeta = CERTIFICATION_CATEGORY_META[certification.category]

  return (
    <article
      className="project-card certification-card"
      style={{ animationDelay: `${animationIndex * 0.08}s` }}
    >
      <div className="certification-card__top">
        <div className="certification-card__icon-box">
          <Icon icon={categoryMeta.icon} className="card-icon" />
        </div>
        <div className="certification-card__badges">
          <span className="summary-chip">{certification.categoryLabel}</span>
          <span className="certification-score-badge">
            <Icon icon="mdi:star" />
            {certification.evaluationScore.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="certification-card__body">
        <h3>{certification.title}</h3>
        <p className="certification-card__institution">{certification.institution}</p>
        <p className="certification-card__summary">{certification.summary}</p>
      </div>

      <div className="certification-card__metrics">
        <span>
          <Icon icon="mdi:clock-outline" />
          {certification.totalHours.toLocaleString('es-CO')} h
        </span>
        <span>
          <Icon icon="mdi:calendar-check-outline" />
          {certification.issuedDate}
        </span>
        <span>
          <Icon icon="mdi:file-certificate-outline" />
          {certification.documents.length} doc. SENA
        </span>
      </div>

      <div className="project-tags">
        {certification.skills.slice(0, 4).map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <div className="project-card__footer">
        <button
          type="button"
          onClick={() => onSelect(certification.id)}
          className="project-link"
          data-tooltip={`Ver competencias y registro de ${certification.shortTitle}`}
        >
          <span>Ver detalles</span>
          <Icon icon="mdi:arrow-right" />
        </button>
      </div>
    </article>
  )
}
