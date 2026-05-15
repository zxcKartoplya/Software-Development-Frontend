export const API_ROUTES = {
  cars: '/cars',
  car: (id: number | string) => `/cars/${id}`,
} as const
