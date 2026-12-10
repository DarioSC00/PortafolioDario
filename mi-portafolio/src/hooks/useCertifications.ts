import { useMemo, useState } from 'react'
import { certificationService } from '../services/certificationService'
import type {
  CategoryFilterOption,
  Certification,
  CertificationCategoryFilter,
  CertificationStats,
  ICertificationService,
} from '../types/certification'

export interface UseCertificationsResult {
  readonly certifications: readonly Certification[]
  readonly stats: CertificationStats
  readonly categoryOptions: readonly CategoryFilterOption[]
  readonly selectedCategory: CertificationCategoryFilter
  readonly selectedCertification: Certification | null
  readonly isModalOpen: boolean
  setSelectedCategory: (category: CertificationCategoryFilter) => void
  openCertification: (id: string) => void
  closeModal: () => void
}

export function useCertifications(
  service: ICertificationService = certificationService
): UseCertificationsResult {
  const [selectedCategory, setSelectedCategory] =
    useState<CertificationCategoryFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const certifications = useMemo(
    () => service.filterByCategory(selectedCategory),
    [service, selectedCategory]
  )

  const stats = useMemo(() => service.getStats(), [service])

  const categoryOptions = useMemo(() => service.getCategoryOptions(), [service])

  const selectedCertification = useMemo(
    () => (selectedId ? service.getById(selectedId) ?? null : null),
    [service, selectedId]
  )

  function openCertification(id: string) {
    setSelectedId(id)
    setIsModalOpen(true)
  }

  function closeModal() {
    setIsModalOpen(false)
    setSelectedId(null)
  }

  return {
    certifications,
    stats,
    categoryOptions,
    selectedCategory,
    selectedCertification,
    isModalOpen,
    setSelectedCategory,
    openCertification,
    closeModal,
  }
}
