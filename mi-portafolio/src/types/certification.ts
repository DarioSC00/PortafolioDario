export type CertificationCategory = 'degree' | 'course'

export type CertificationCategoryFilter = 'all' | CertificationCategory

export type DocumentKind = 'title' | 'graduation_act' | 'transcript' | 'certificate' | 'evaluation'

export interface VerificationDocument {
  readonly code: string
  readonly kind: DocumentKind
  readonly label: string
  readonly registerNumber?: string
  readonly issuedDate: string
  readonly signerName: string
  readonly signerRole: string
}

export interface CertificationCompetency {
  readonly name: string
  readonly evaluation: number
  readonly hours: number
  readonly learningOutcomes: readonly string[]
}

export interface Certification {
  readonly id: string
  readonly title: string
  readonly shortTitle: string
  readonly category: CertificationCategory
  readonly categoryLabel: string
  readonly institution: string
  readonly campus: string
  readonly city: string
  readonly modality?: string
  readonly startDate?: string
  readonly endDate?: string
  readonly issuedDate: string
  readonly registerNumber?: string
  readonly totalHours: number
  readonly evaluationScore: number
  readonly evaluationLabel: string
  readonly verificationPortalUrl: string
  readonly summary: string
  readonly highlights: readonly string[]
  readonly skills: readonly string[]
  readonly documents: readonly VerificationDocument[]
  readonly competencies?: readonly CertificationCompetency[]
}

export type CertificationCardSummary = Pick<
  Certification,
  | 'id'
  | 'title'
  | 'shortTitle'
  | 'category'
  | 'categoryLabel'
  | 'institution'
  | 'issuedDate'
  | 'totalHours'
  | 'evaluationScore'
  | 'evaluationLabel'
  | 'summary'
  | 'skills'
  | 'documents'
  | 'competencies'
>

export interface CertificationStats {
  readonly totalCertifications: number
  readonly totalHours: number
  readonly totalDocuments: number
  readonly averageScore: number
}

export interface CategoryFilterOption {
  readonly value: CertificationCategoryFilter
  readonly label: string
  readonly count: number
}

export interface ICertificationService {
  getAll(): readonly Certification[]
  getById(id: string): Certification | undefined
  filterByCategory(category: CertificationCategoryFilter): readonly Certification[]
  getStats(items?: readonly Certification[]): CertificationStats
  getCategoryOptions(): readonly CategoryFilterOption[]
}
