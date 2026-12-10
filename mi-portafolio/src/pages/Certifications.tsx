import { Link } from 'react-router-dom'
import CertificationsSection from '../components/certifications/CertificationsSection'

export default function Certifications() {
  return (
    <section className="certifications-page">
      <CertificationsSection
        eyebrow="Certificaciones SENA"
        title="Formación académica y credenciales verificables."
        description="Cada certificación reúne la intensidad horaria, evaluación obtenida, competencias aprobadas y códigos de verificación ante el registro electrónico del SENA."
        showStats
        showFilter
      />

      <div className="certifications-cta">
        <h3>¿Quieres conocer cómo aplico esta formación en código real?</h3>
        <p>
          Explora los proyectos desarrollados o ponte en contacto para conversar sobre nuevas oportunidades.
        </p>
        <div className="certifications-cta__actions">
          <Link to="/projects" className="primary-button">
            Ver proyectos
          </Link>
          <Link to="/contact" className="secondary-button">
            Contactar ahora
          </Link>
        </div>
      </div>
    </section>
  )
}
