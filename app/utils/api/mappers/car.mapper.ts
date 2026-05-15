import type { ApiCar, ApiCreateCarBody, ApiUpdateCarBody } from '~/types/api/car'
import type { Car, CarFormValues } from '~/types/car'
import { mapArrayResponse } from '~/utils/api/mappers/mapArrayResponse'

export const mapCar = (dto: ApiCar): Car => ({
  id: dto.id,
  bodyType: dto.body_type,
  seatsCount: dto.seats_count,
  engine: {
    type: dto.engine_type,
    power: dto.engine_power,
  },
  transmission: {
    type: dto.transmission_type,
  },
  assemblyType: dto.assembly_type,
})

export const mapCars = (dtoList: ApiCar[]): Car[] => mapArrayResponse(dtoList, mapCar)

export const mapCreateCarBody = (values: CarFormValues): ApiCreateCarBody => ({
  body_type: values.bodyType,
  seats_count: values.seatsCount,
  engine_type: values.engineType,
  engine_power: values.enginePower,
  transmission_type: values.transmissionType,
  assembly_type: values.assemblyType,
})

export const mapUpdateCarBody = (values: CarFormValues): ApiUpdateCarBody => mapCreateCarBody(values)
