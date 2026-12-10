import { useCertifications } from '../../hooks/useCertifications'
import type { ICertificationService } from '../../types/certification'
import CertificationCard from './CertificationCard'
import CertificationDetailModal from './CertificationDetailModal'
import CertificationFilter from './CertificationFilter'
import CertificationStatsBar from './CertificationStatsBar'

interface CertificationsSectionProps {
  readonly eyebrow?: string
  readonly title?: string
  readonly description?: string
  readonly showStats?: boolean
  readonly showFilter?: boolean
  readonly service?: ICertificationService
}

export default function CertificationsSection({
  eyebrow = 'Certificaciones Oficiales',
  title = 'Formación titulada y cursos certificados por el SENA.',
  description = 'Respaldo académico oficial en análisis y desarrollo de software, formulación y evaluación de proyectos, autogestión y competencias laborales.',
  showStats = true,
  showFilter = true,
  service,
}: CertificationsSectionProps) {
  const {
    certifications,
    stats,
    categoryOptions,
    selectedCategory,
    selectedCertification,
    isModalOpen,
    setSelectedCategory,
    openCertification,
    closeModal,
  } = useCertifications(service)

  return (
    <div className="certifications-section">
      <div className="section-intro">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      {showStats && <CertificationStatsBar stats={stats} />}

      {showFilter && (
        <CertificationFilter
          selectedCategory={selectedCategory}
          options={categoryOptions}
          onChange={setSelectedCategory}
        />
      )}

      <div className="certifications-grid">
        {certifications.map((certification, index) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
            onSelect={openCertification}
            animationIndex={index}
          />
        ))}
      </div>

      <CertificationDetailModal
        open={isModalOpen}
        certification={selectedCertification}
        onClose={closeModal}
      />
    </div>
  )
}
