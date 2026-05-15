import { ApiHttpCode, type ApiErrorPayload } from '~/types/api/common'

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly payload?: ApiErrorPayload,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export class UnauthorizedError extends ApiError {
  constructor(payload?: ApiErrorPayload) {
    super(payload?.message ?? 'Требуется авторизация', ApiHttpCode.Unauthorized, payload)
    this.name = 'UnauthorizedError'
  }
}

export class ValidationError extends ApiError {
  constructor(payload?: ApiErrorPayload) {
    super(payload?.message ?? 'Ошибка валидации', ApiHttpCode.Validation, payload)
    this.name = 'ValidationError'
  }
}

export class CommonError extends ApiError {
  constructor(payload?: ApiErrorPayload, statusCode = ApiHttpCode.BadRequest) {
    super(payload?.message ?? 'Ошибка запроса', statusCode, payload)
    this.name = 'CommonError'
  }
}

export class NotFoundError extends ApiError {
  constructor(payload?: ApiErrorPayload) {
    super(payload?.message ?? 'Ресурс не найден', ApiHttpCode.NotFound, payload)
    this.name = 'NotFoundError'
  }
}

export const createApiError = (statusCode: number, payload?: ApiErrorPayload): ApiError => {
  if (statusCode === ApiHttpCode.Unauthorized || statusCode === ApiHttpCode.Forbidden) {
    return new UnauthorizedError(payload)
  }

  if (statusCode === ApiHttpCode.Validation) {
    return new ValidationError(payload)
  }

  if (statusCode === ApiHttpCode.NotFound) {
    return new NotFoundError(payload)
  }

  return new CommonError(payload, statusCode)
}
