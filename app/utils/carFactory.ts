import type { Car, CarFormValues } from '~/types/car'

export class CarFactory {
  static formValues(car: Car): CarFormValues {
    return {
      bodyType: car.bodyType,
      seatsCount: car.seatsCount,
      engineType: car.engine.type,
      enginePower: car.engine.power,
      transmissionType: car.transmission.type,
      assemblyType: car.assemblyType,
    }
  }
}
