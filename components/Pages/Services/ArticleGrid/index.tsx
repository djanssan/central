import { FC, useEffect, useState } from 'react'
import { Container } from '~/components/General/Container'
import ServicesCard from '~/components/General/ServicesCard'
import AnimateOnUpdate from '~/components/Layout/AnimateOnUpdate'
import FilterBar from '~/components/Pages/Services/ArticleGrid/FilterBar'
import { servicesArticlePlaceholders } from '~/components/Pages/Services/presets'
import { scrollToCalendarBooking } from '~/utils/scroll'

interface ArticleGridProps {
  onServiceClick?: (slug: string) => void
  hasServiceSelected?: boolean
}

const ArticleGrid: FC<ArticleGridProps> = ({ onServiceClick, hasServiceSelected }) => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [filteredArticles, setFilteredArticles] = useState(servicesArticlePlaceholders)
  const filterCategories = [
    ...new Set(servicesArticlePlaceholders.map((event) => [...event.tags].flat()).flat()),
  ]
  const hasFiltersApplied = selectedFilters.length > 0
  const hasAdvancedServices = process.env.NEXT_PUBLIC_ADVANCED_SERVICES === 'TRUE'

  const toggleFilter = (filter: string) =>
    setSelectedFilters((prev) => {
      const nonFeaturedCategories = ['Cut', 'Shave', 'Extra']

      // If clicking Featured, just toggle it
      if (filter === 'Featured') {
        if (prev.includes('Featured')) {
          return prev.filter((item) => item !== 'Featured')
        }
        return [...prev, 'Featured']
      }

      // If clicking a non-Featured category
      if (nonFeaturedCategories.includes(filter)) {
        // If already selected, deselect it
        if (prev.includes(filter)) {
          return prev.filter((item) => item !== filter)
        }
        // Otherwise, remove all other non-Featured categories and add this one
        const withoutOtherCategories = prev.filter((item) => !nonFeaturedCategories.includes(item))
        return [...withoutOtherCategories, filter]
      }

      // Default toggle for any other filters
      if (prev.includes(filter)) {
        return prev.filter((item) => item !== filter)
      }
      return [...prev, filter]
    })

  useEffect(() => {
    if (selectedFilters.length) {
      setFilteredArticles(
        servicesArticlePlaceholders.filter((article) =>
          selectedFilters.every((filter) => article.tags.includes(filter)),
        ),
      )
    } else {
      setFilteredArticles(servicesArticlePlaceholders)
    }
  }, [selectedFilters])

  if (!hasAdvancedServices) {
    // Group articles by category
    const groupedArticles: Record<string, typeof filteredArticles> = {}
    const categories = ['Cut', 'Shave', 'Extra']

    filteredArticles.forEach((article) => {
      const category = article.tags.find((tag) => categories.includes(tag)) || 'Other'
      if (!groupedArticles[category]) {
        groupedArticles[category] = []
      }
      groupedArticles[category].push(article)
    })

    return (
      <section>
        <Container className="py-[120px]">
          <h1 className="text-display-l mb-8">Services</h1>
          <FilterBar
            filterCategories={filterCategories}
            selectedFilters={selectedFilters}
            toggleFilter={toggleFilter}
          />
          <div className="space-y-12">
            {categories.map((category) => {
              const articlesInCategory = groupedArticles[category]
              if (!articlesInCategory || articlesInCategory.length === 0) return null

              return (
                <div key={category}>
                  <h2 className="text-subheading mb-6">{category}</h2>
                  <div className="space-y-4">
                    {articlesInCategory.map((article) => (
                      <div
                        key={article.title}
                        className="border border-mid-grey rounded-lg p-6 cursor-pointer hover:border-dark-grey transition-all"
                        onClick={() => {
                          if (onServiceClick) {
                            onServiceClick(article.slug)
                            scrollToCalendarBooking(!!hasServiceSelected)
                          }
                        }}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="text-base font-bold mb-1">{article.title}</h3>
                            {article.duration && (
                              <p className="text-sm text-mid-grey mb-2">{article.duration}</p>
                            )}
                            {article.description && (
                              <p className="text-sm">{article.description}</p>
                            )}
                          </div>
                          {article.price && (
                            <div className="text-base font-bold whitespace-nowrap">
                              {article.price}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>
    )
  }

  return (
    <section>
      <Container className="py-[120px]">
        <h1 className="text-display-l mb-4">Services</h1>
        <FilterBar
          filterCategories={filterCategories}
          selectedFilters={selectedFilters}
          toggleFilter={toggleFilter}
        />
        <AnimateOnUpdate
          updateKey={hasFiltersApplied}
          className="grid grid-cols-3 gap-4"
        >
          {filteredArticles.map((article, i) => (
            <ServicesCard
              key={article.title}
              article={article}
              isFirst={i === 0 && !hasFiltersApplied}
              isPastFirstRow={i > 2 && !hasFiltersApplied}
              onServiceClick={onServiceClick}
              hasServiceSelected={hasServiceSelected}
            />
          ))}
        </AnimateOnUpdate>
      </Container>
    </section>
  )
}

export default ArticleGrid
