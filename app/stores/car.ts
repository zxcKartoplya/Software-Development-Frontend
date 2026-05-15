import type { BodyType, Car, CarFilters, CarFormValues } from '~/types/car'
import {
  mapCar,
  mapCars,
  mapCreateCarBody,
  mapUpdateCarBody,
} from '~/utils/api/mappers/car.mapper'

export const useCarStore = defineStore('car', () => {
  // PRIVATE
  const {
    createCar: createCarEndpoint,
    deleteCar: deleteCarEndpoint,
    getCar,
    getCars,
    updateCar: updateCarEndpoint,
  } = useCarApi()
  const {
    handleAction,
    handleResponse,
  } = useApi()

  // STATE
  const cars = ref<Car[]>([])
  const selectedCar = ref<Car | null>(null)
  const filters = ref<CarFilters>({
    bodyType: 'all',
  })
  const isLoading = ref(false)
  const isSaving = ref(false)
  const isDeleting = ref(false)
  const errorMessage = ref<string | null>(null)

  // GETTERS
  const filteredCars = computed(() => {
    if (filters.value.bodyType === 'all') {
      return cars.value
    }

    return cars.value.filter(car => car.bodyType === filters.value.bodyType)
  })
  const hasCars = computed(() => filteredCars.value.length > 0)

  // ACTIONS
  const setBodyTypeFilter = (bodyType: BodyType | 'all') => {
    filters.value.bodyType = bodyType
  }

  const fetchCars = async () => {
    errorMessage.value = null

    try {
      cars.value = await handleResponse(
        'fetch cars',
        getCars,
        isLoading,
        mapCars,
      )
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось загрузить автомобили'
    }
  }

  const fetchCar = async (id: string) => {
    errorMessage.value = null

    try {
      selectedCar.value = await handleResponse(
        'fetch car',
        () => getCar(id),
        isLoading,
        mapCar,
      )

      return selectedCar.value
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось загрузить автомобиль'
      selectedCar.value = null

      return null
    }
  }

  const createCar = async (values: CarFormValues) => {
    errorMessage.value = null

    try {
      const car = await handleResponse(
        'create car',
        () => createCarEndpoint(mapCreateCarBody(values)),
        isSaving,
        mapCar,
      )

      cars.value = [car, ...cars.value]

      return car
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось создать автомобиль'
      throw error
    }
  }

  const updateCar = async (id: number | string, values: CarFormValues) => {
    errorMessage.value = null

    try {
      const car = await handleResponse(
        'update car',
        () => updateCarEndpoint(id, mapUpdateCarBody(values)),
        isSaving,
        mapCar,
      )
      const index = cars.value.findIndex(item => String(item.id) === String(id))

      if (index >= 0) {
        cars.value[index] = car
      }

      selectedCar.value = car

      return car
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось обновить автомобиль'
      throw error
    }
  }

  const deleteCar = async (id: number | string) => {
    errorMessage.value = null

    try {
      await handleAction(
        'delete car',
        () => deleteCarEndpoint(id),
        isDeleting,
      )

      cars.value = cars.value.filter(car => String(car.id) !== String(id))

      if (String(selectedCar.value?.id) === String(id)) {
        selectedCar.value = null
      }
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось удалить автомобиль'
      throw error
    }
  }

  return {
    cars,
    selectedCar,
    filters,
    isLoading,
    isSaving,
    isDeleting,
    errorMessage,
    filteredCars,
    hasCars,
    setBodyTypeFilter,
    fetchCars,
    fetchCar,
    createCar,
    updateCar,
    deleteCar,
  }
})
