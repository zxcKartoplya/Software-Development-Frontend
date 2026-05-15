export enum ApiHttpCode {
  BadRequest = 400,
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  Validation = 422,
  ServerError = 500,
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string | null
}

export interface ApiSimpleResponse {
  success: boolean
  data?: null
  message?: string | null
}

export interface ApiPaginationMeta {
  current_page: number
  from: number | null
  last_page: number
  per_page: number
  to: number | null
  total: number
}

export interface ApiPaginationLinks {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

export interface ApiPaginatedResponse<T> {
  success: boolean
  data: T[]
  meta: ApiPaginationMeta
  links: ApiPaginationLinks
  message?: string | null
}

export interface ApiErrorPayload {
  message?: string
  errors?: Record<string, string[]>
}
