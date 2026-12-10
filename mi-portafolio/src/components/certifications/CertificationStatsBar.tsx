import { Icon } from '@iconify/react'
import type { CertificationStats } from '../../types/certification'

interface CertificationStatsBarProps {
  readonly stats: CertificationStats
}

interface StatItemConfig {
  readonly key: string
  readonly chip: string
  readonly icon: string
  readonly getValue: (stats: CertificationStats) => string
  readonly description: string
}

const STAT_ITEMS: readonly StatItemConfig[] = [
  {
    key: 'total',
    chip: 'Programas',
    icon: 'mdi:certificate-outline',
    getValue: (stats) => `${stats.totalCertifications} Certificaciones`,
    description: 'Formación titulada y cursos complementarios SENA.',
  },
  {
    key: 'hours',
    chip: 'Intensidad',
    icon: 'mdi:clock-outline',
    getValue: (stats) => `${stats.totalHours.toLocaleString('es-CO')} horas`,
    description: 'Carga académica total aprobada y certificada.',
  },
  {
    key: 'score',
    chip: 'Desempeño',
    icon: 'mdi:star-check-outline',
    getValue: (stats) => `${stats.averageScore.toFixed(1)} / 5.0`,
    description: 'Calificación promedio equivalente en todas las áreas.',
  },
  {
    key: 'documents',
    chip: 'Respaldo',
    icon: 'mdi:shield-check-outline',
    getValue: (stats) => `${stats.totalDocuments} Documentos`,
    description: 'Actas, diplomas y registros verificables ante el SENA.',
  },
]

export default function CertificationStatsBar({ stats }: CertificationStatsBarProps) {
  return (
    <div className="summary-grid">
      {STAT_ITEMS.map((item) => (
        <article key={item.key} className="summary-card certification-stat-card">
          <div className="certification-stat-card__top">
            <span className="summary-chip">{item.chip}</span>
            <Icon icon={item.icon} className="card-icon" />
          </div>
          <h3>{item.getValue(stats)}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  )
}
