import {
  ASSEMBLY_TYPES,
  BODY_TYPES,
  type AssemblyType,
  type BodyType,
  type CarFormValues,
} from '~/types/car'

export const BODY_TYPE_LABELS: Record<BodyType, string> = {
  Sedan: 'Sedan',
  Hatchback: 'Hatchback',
  Wagon: 'Wagon',
}

export const ASSEMBLY_TYPE_LABELS: Record<AssemblyType, string> = {
  AUTO: 'AUTO',
  MANUAL: 'MANUAL',
}

export const BODY_TYPE_OPTIONS = BODY_TYPES.map(value => ({
  label: BODY_TYPE_LABELS[value],
  value,
}))

export const BODY_TYPE_FILTER_OPTIONS = [
  {
    label: 'Все кузова',
    value: 'all',
  },
  ...BODY_TYPE_OPTIONS,
]

export const ASSEMBLY_TYPE_OPTIONS = ASSEMBLY_TYPES.map(value => ({
  label: ASSEMBLY_TYPE_LABELS[value],
  value,
}))

export const DEFAULT_CAR_FORM_VALUES: CarFormValues = {
  bodyType: 'Sedan',
  seatsCount: 5,
  engineType: 'petrol',
  enginePower: 150,
  transmissionType: 'automatic',
  assemblyType: 'AUTO',
}
