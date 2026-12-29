import { useState } from 'react'
import { useVariant } from '../../../../shared/device'
import type { ListingsProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function FreelanceListings() {
  const [query, setQuery] = useState('')
  const [work, setWork] = useState('')
  const [area, setArea] = useState('')
  const [prop, setProp] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)

  return useVariant<ListingsProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      query,
      onQuery: setQuery,
      work,
      onWork: setWork,
      area,
      onArea: setArea,
      prop,
      onProp: setProp,
      filtersOpen,
      onToggleFilters: () => setFiltersOpen((o) => !o),
    },
  )
}
