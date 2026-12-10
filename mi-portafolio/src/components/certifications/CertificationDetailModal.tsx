import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from '@iconify/react'
import { XMarkIcon } from '@heroicons/react/24/solid'
import { CERTIFICATION_CATEGORY_META } from '../../services/certificationService'
import type { Certification } from '../../types/certification'
import CompetencyBreakdown from './CompetencyBreakdown'
import VerificationDocumentsList from './VerificationDocumentsList'

interface CertificationDetailModalProps {
  readonly open: boolean
  readonly certification: Certification | null
  readonly onClose: () => void
}

export default function CertificationDetailModal({
  open,
  certification,
  onClose,
}: CertificationDetailModalProps) {
  const [visible, setVisible] = useState(open)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    if (open) {
      setVisible(true)
      document.body.style.overflow = 'hidden'
    }
  }, [open])

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = ''
    }
  }, [visible])

  useEffect(() => {
    if (!visible) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [visible])

  function handleClose() {
    setClosing(true)
    setTimeout(() => {
      setClosing(false)
      setVisible(false)
      document.body.style.overflow = ''
      onClose()
    }, 240)
  }

  if (!visible || !certification) return null

  const categoryMeta = CERTIFICATION_CATEGORY_META[certification.category]

  const content = (
    <div
      className="modal-wrapper"
      aria-modal="true"
      role="dialog"
      aria-label={certification.title}
      onClick={handleClose}
    >
      <div className="modal-overlay" />

      <div
        className={`modal-panel ${closing ? 'modal-leave' : 'modal-enter'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <div className="modal-title-group">
            <Icon icon={categoryMeta.icon} className="modal-icon" />
            <div>
              <h3 className="modal-title">{certification.title}</h3>
              <div className="modal-subtitle">
                {certification.institution} · {certification.campus}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="modal-close"
            aria-label="Cerrar"
          >
            <XMarkIcon width={22} height={22} />
          </button>
        </header>

        <div className="modal-body certification-modal-body">
          <div className="certification-modal-meta-grid">
            <div className="certification-meta-pill">
              <span>Tipo</span>
              <strong>{certification.categoryLabel}</strong>
            </div>
            <div className="certification-meta-pill">
              <span>Intensidad Horaria</span>
              <strong>{certification.totalHours.toLocaleString('es-CO')} horas</strong>
            </div>
            <div className="certification-meta-pill">
              <span>Evaluación</span>
              <strong>{certification.evaluationLabel}</strong>
            </div>
            <div className="certification-meta-pill">
              <span>Expedición</span>
              <strong>
                {certification.issuedDate} · {certification.city}
              </strong>
            </div>
            {certification.startDate && certification.endDate && (
              <div className="certification-meta-pill">
                <span>Periodo Lectivo y Práctico</span>
                <strong>
                  {certification.startDate} – {certification.endDate}
                </strong>
              </div>
            )}
            {certification.modality && (
              <div className="certification-meta-pill">
                <span>Modalidad</span>
                <strong>{certification.modality}</strong>
              </div>
            )}
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Icon icon="mdi:text-box-outline" className="modal-section-icon" />
              Descripción Académica
            </h4>
            <p className="certification-modal-summary">{certification.summary}</p>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Icon icon="mdi:star-circle" className="modal-section-icon" />
              Aspectos Destacados
            </h4>
            <ul className="modal-feature-list">
              {certification.highlights.map((item) => (
                <li key={item} className="modal-feature-item">
                  <span className="modal-feature-dot">•</span>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Icon icon="mdi:tag-multiple-outline" className="modal-section-icon" />
              Áreas y Competencias Clave
            </h4>
            <div className="modal-badge-row">
              {certification.skills.map((skill) => (
                <span key={skill} className="modal-tech-badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {certification.competencies && (
            <CompetencyBreakdown competencies={certification.competencies} />
          )}

          <VerificationDocumentsList
            documents={certification.documents}
            verificationPortalUrl={certification.verificationPortalUrl}
          />
        </div>

        <div className="modal-actions">
          <button type="button" onClick={handleClose} className="primary-button">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(content, document.body)
}
