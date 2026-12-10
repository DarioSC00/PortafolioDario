import { Icon } from '@iconify/react'
import type {
  CategoryFilterOption,
  CertificationCategoryFilter,
} from '../../types/certification'

interface CertificationFilterProps {
  readonly selectedCategory: CertificationCategoryFilter
  readonly options: readonly CategoryFilterOption[]
  readonly onChange: (category: CertificationCategoryFilter) => void
}

export default function CertificationFilter({
  selectedCategory,
  options,
  onChange,
}: CertificationFilterProps) {
  if (options.length <= 1) {
    return null
  }

  return (
    <div className="projects-filter-container">
      <label htmlFor="certification-category-filter" className="filter-label">
        <Icon icon="mdi:filter-variant" className="filter-icon-inline" />
        <span>Filtrar por tipo de formación:</span>
      </label>
      <div className="select-wrapper">
        <select
          id="certification-category-filter"
          value={selectedCategory}
          onChange={(e) => onChange(e.target.value as CertificationCategoryFilter)}
          className="premium-select"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label} ({option.count})
            </option>
          ))}
        </select>
        <Icon icon="mdi:chevron-down" className="select-arrow" />
      </div>
    </div>
  )
}
