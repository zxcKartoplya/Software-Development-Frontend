import type { ApiCar, ApiCreateCarBody, ApiUpdateCarBody } from '~/types/api/car'
import { API_ROUTES } from '~/const/api'

export const useCarApi = () => {
  const {
    useDelete,
    useGet,
    usePost,
    usePut,
  } = useApi()

  const getCars = async () => {
    return await useGet<ApiCar[]>(API_ROUTES.cars)
  }

  const getCar = async (id: number | string) => {
    return await useGet<ApiCar>(API_ROUTES.car(id))
  }

  const createCar = async (body: ApiCreateCarBody) => {
    return await usePost<ApiCar, ApiCreateCarBody>(API_ROUTES.cars, body)
  }

  const updateCar = async (id: number | string, body: ApiUpdateCarBody) => {
    return await usePut<ApiCar, ApiUpdateCarBody>(API_ROUTES.car(id), body)
  }

  const deleteCar = async (id: number | string) => {
    return await useDelete<void>(API_ROUTES.car(id))
  }

  return {
    getCars,
    getCar,
    createCar,
    updateCar,
    deleteCar,
  }
}
