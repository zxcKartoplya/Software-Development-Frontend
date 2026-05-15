import type { AssemblyType, BodyType } from '~/types/car'

export interface ApiCar {
  id: number
  body_type: BodyType
  seats_count: number
  engine_type: string
  engine_power: number
  transmission_type: string
  assembly_type: AssemblyType
}

export interface ApiCreateCarBody {
  body_type: BodyType
  seats_count: number
  engine_type: string
  engine_power: number
  transmission_type: string
  assembly_type: AssemblyType
}

export type ApiUpdateCarBody = Partial<ApiCreateCarBody>
