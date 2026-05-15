import { $fetch as apiFetch, type FetchOptions } from 'ofetch'
import type { ApiErrorPayload, ApiPaginatedResponse, ApiResponse, ApiSimpleResponse } from '~/types/api/common'
import type { PaginatedData } from '~/types/pagination'
import { ApiError, createApiError, CommonError } from '~/utils/api/errors'
import { mapPaginationLinks, mapPaginationMeta } from '~/utils/api/mappers/pagination.mapper'

type ApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface LoadingRef {
  value: boolean
}

interface ApiRequestOptions<TBody = undefined> {
  body?: TBody
  query?: object
  headers?: Record<string, string>
}

const getErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof Error) {
    return error.message
  }

  return fallback
}

const rethrowApiError = (error: unknown, action: string): never => {
  if (error instanceof ApiError) {
    throw error
  }

  throw new CommonError({ message: getErrorMessage(error, `Failed action: ${action}`) })
}

const ensureSuccess = (success: boolean, action: string, message?: string | null) => {
  if (!success) {
    throw new CommonError({ message: message ?? `Failed action: ${action}` })
  }
}

const isApiResponse = <TDto>(response: ApiResponse<TDto> | TDto): response is ApiResponse<TDto> => {
  return typeof response === 'object'
    && response !== null
    && 'success' in response
    && 'data' in response
}

const isApiSimpleResponse = (response: ApiSimpleResponse | unknown): response is ApiSimpleResponse => {
  return typeof response === 'object'
    && response !== null
    && 'success' in response
}

export const useApi = () => {
  const config = useRuntimeConfig()
  const { token } = useAuth()

  const buildOptions = <TBody = undefined>(
    method: ApiMethod,
    options: ApiRequestOptions<TBody> = {},
  ) => {
    const requestHeaders = import.meta.server ? useRequestHeaders(['cookie']) : {}
    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...requestHeaders,
      ...options.headers,
    }

    if (token.value) {
      headers.Authorization = `Bearer ${token.value}`
    }

    return {
      baseURL: config.public.apiUrl,
      method,
      body: options.body as FetchOptions['body'],
      query: options.query as FetchOptions['query'],
      credentials: 'include' as const,
      headers,
      onResponseError({ response }: { response: { status: number, _data?: ApiErrorPayload } }) {
        throw createApiError(response.status, response._data)
      },
    } satisfies FetchOptions
  }

  const request = async <TResponse, TBody = undefined>(
    method: ApiMethod,
    url: string,
    options: ApiRequestOptions<TBody> = {},
  ): Promise<TResponse> => {
    return await apiFetch<TResponse>(url, buildOptions(method, options))
  }

  const useGet = async <TResponse>(
    url: string,
    options: ApiRequestOptions = {},
  ): Promise<TResponse> => await request<TResponse>('GET', url, options)

  const usePost = async <TResponse, TBody>(
    url: string,
    body?: TBody,
    options: ApiRequestOptions<TBody> = {},
  ): Promise<TResponse> => await request<TResponse, TBody>('POST', url, {
    ...options,
    body,
  })

  const usePut = async <TResponse, TBody>(
    url: string,
    body?: TBody,
    options: ApiRequestOptions<TBody> = {},
  ): Promise<TResponse> => await request<TResponse, TBody>('PUT', url, {
    ...options,
    body,
  })

  const usePatch = async <TResponse, TBody>(
    url: string,
    body?: TBody,
    options: ApiRequestOptions<TBody> = {},
  ): Promise<TResponse> => await request<TResponse, TBody>('PATCH', url, {
    ...options,
    body,
  })

  const useDelete = async <TResponse>(
    url: string,
    options: ApiRequestOptions = {},
  ): Promise<TResponse> => await request<TResponse>('DELETE', url, options)

  const setLoading = (loading: LoadingRef | undefined, value: boolean) => {
    if (loading) {
      loading.value = value
    }
  }

  const handleResponse = async <TDto, TModel = TDto>(
    action: string,
    requestCallback: () => Promise<ApiResponse<TDto> | TDto>,
    loading?: LoadingRef,
    mapper?: (dto: TDto) => TModel,
  ): Promise<TModel> => {
    setLoading(loading, true)

    try {
      const response = await requestCallback()
      const dto = isApiResponse(response) ? response.data : response

      if (isApiResponse(response)) {
        ensureSuccess(response.success, action, response.message)
      }

      if (dto === null || dto === undefined) {
        throw new CommonError({ message: `Empty response: ${action}` })
      }

      return mapper ? mapper(dto) : dto as unknown as TModel
    } catch (error) {
      return rethrowApiError(error, action)
    } finally {
      setLoading(loading, false)
    }
  }

  const handlePaginatedResponse = async <TDto, TModel = TDto>(
    action: string,
    requestCallback: () => Promise<ApiPaginatedResponse<TDto>>,
    loading?: LoadingRef,
    mapper?: (dtoList: TDto[]) => TModel[],
  ): Promise<PaginatedData<TModel>> => {
    setLoading(loading, true)

    try {
      const response = await requestCallback()
      ensureSuccess(response.success, action, response.message)
      const items = mapper ? mapper(response.data) : response.data as unknown as TModel[]

      return {
        items,
        meta: mapPaginationMeta(response.meta),
        links: mapPaginationLinks(response.links),
      }
    } catch (error) {
      return rethrowApiError(error, action)
    } finally {
      setLoading(loading, false)
    }
  }

  const handleAction = async (
    action: string,
    requestCallback: () => Promise<ApiSimpleResponse | unknown>,
    loading?: LoadingRef,
  ): Promise<void> => {
    setLoading(loading, true)

    try {
      const response = await requestCallback()

      if (isApiSimpleResponse(response)) {
        ensureSuccess(response.success, action, response.message)
      }
    } catch (error) {
      rethrowApiError(error, action)
    } finally {
      setLoading(loading, false)
    }
  }

  return {
    buildOptions,
    useGet,
    usePost,
    usePut,
    usePatch,
    useDelete,
    handleResponse,
    handlePaginatedResponse,
    handleAction,
  }
}
