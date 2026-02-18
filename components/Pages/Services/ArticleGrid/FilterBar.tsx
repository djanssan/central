import cx from 'classnames'
import { FC } from 'react'

interface FilterBarProps {
  filterCategories: string[]
  selectedFilters: string[]
  toggleFilter: (category: string) => void
}

const FilterBar: FC<FilterBarProps> = ({ filterCategories, selectedFilters, toggleFilter }) => (
  <ul className="mb-16 flex flex-wrap gap-2 lg:flex-nowrap">
    {filterCategories.map((category) => {
      const isSelected = selectedFilters.includes(category)
      return (
        <button
          key={category}
          className={cx(
            'flex h-9 select-none items-center justify-center rounded-full border px-4 transition-all',
            {
              'border-dark-grey bg-dark-grey text-white': isSelected,
              'border-dark-grey text-dark-grey hover:bg-dark-grey hover:text-white': !isSelected,
            }
          )}
          onClick={() => toggleFilter(category)}
        >
          <span className="text-caption">{category}</span>
        </button>
      )
    })}
  </ul>
)

export default FilterBar
