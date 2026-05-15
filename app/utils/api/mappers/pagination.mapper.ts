import type { ApiPaginationLinks, ApiPaginationMeta } from '~/types/api/common'
import type { PaginationLinks, PaginationMeta } from '~/types/pagination'

export const mapPaginationMeta = (meta: ApiPaginationMeta): PaginationMeta => ({
  currentPage: meta.current_page,
  from: meta.from,
  lastPage: meta.last_page,
  perPage: meta.per_page,
  to: meta.to,
  total: meta.total,
})

export const mapPaginationLinks = (links: ApiPaginationLinks): PaginationLinks => ({
  first: links.first,
  last: links.last,
  prev: links.prev,
  next: links.next,
})
