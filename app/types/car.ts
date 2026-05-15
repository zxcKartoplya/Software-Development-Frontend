export const BODY_TYPES = ['Sedan', 'Hatchback', 'Wagon'] as const
export const ASSEMBLY_TYPES = ['AUTO', 'MANUAL'] as const

export type BodyType = typeof BODY_TYPES[number]
export type AssemblyType = typeof ASSEMBLY_TYPES[number]

export interface Engine {
  type: string
  power: number
}

export interface Transmission {
  type: string
}

export interface Car {
  id: number
  bodyType: BodyType
  seatsCount: number
  engine: Engine
  transmission: Transmission
  assemblyType: AssemblyType
}

export interface CarFormValues {
  bodyType: BodyType
  seatsCount: number
  engineType: string
  enginePower: number
  transmissionType: string
  assemblyType: AssemblyType
}

export interface CarFilters {
  bodyType: BodyType | 'all'
}
