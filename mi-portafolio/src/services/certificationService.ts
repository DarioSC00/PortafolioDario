import certificationsData from '../data/certifications'
import type {
  CategoryFilterOption,
  Certification,
  CertificationCategory,
  CertificationCategoryFilter,
  CertificationStats,
  ICertificationService,
} from '../types/certification'

export const CERTIFICATION_CATEGORY_META: Record<
  CertificationCategory,
  { readonly label: string; readonly pluralLabel: string; readonly icon: string }
> = {
  degree: {
    label: 'Título Tecnológico',
    pluralLabel: 'Títulos Tecnológicos',
    icon: 'mdi:school',
  },
  course: {
    label: 'Curso Complementario',
    pluralLabel: 'Cursos Complementarios',
    icon: 'mdi:certificate',
  },
}

const CATEGORY_ORDER: readonly CertificationCategory[] = ['degree', 'course']

export function createCertificationService(
  items: readonly Certification[]
): ICertificationService {
  const getAll = (): readonly Certification[] => items

  const getById = (id: string): Certification | undefined =>
    items.find((item) => item.id === id)

  const filterByCategory = (
    category: CertificationCategoryFilter
  ): readonly Certification[] => {
    if (category === 'all') {
      return items
    }
    return items.filter((item) => item.category === category)
  }

  const getStats = (
    targetItems: readonly Certification[] = items
  ): CertificationStats => {
    const totalCertifications = targetItems.length
    const totalHours = targetItems.reduce((sum, item) => sum + item.totalHours, 0)
    const totalDocuments = targetItems.reduce(
      (sum, item) => sum + item.documents.length,
      0
    )
    const averageScore =
      totalCertifications > 0
        ? targetItems.reduce((sum, item) => sum + item.evaluationScore, 0) /
          totalCertifications
        : 0

    return {
      totalCertifications,
      totalHours,
      totalDocuments,
      averageScore,
    }
  }

  const getCategoryOptions = (): readonly CategoryFilterOption[] => {
    const options: CategoryFilterOption[] = [
      {
        value: 'all',
        label: 'Todas las certificaciones',
        count: items.length,
      },
    ]

    for (const category of CATEGORY_ORDER) {
      const count = items.filter((item) => item.category === category).length
      if (count > 0) {
        options.push({
          value: category,
          label: CERTIFICATION_CATEGORY_META[category].pluralLabel,
          count,
        })
      }
    }

    return options
  }

  return {
    getAll,
    getById,
    filterByCategory,
    getStats,
    getCategoryOptions,
  }
}

export const certificationService: ICertificationService =
  createCertificationService(certificationsData)
