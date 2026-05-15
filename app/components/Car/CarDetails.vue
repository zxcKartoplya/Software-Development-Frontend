<script setup lang="ts">
import {
  ASSEMBLY_TYPE_LABELS,
  BODY_TYPE_LABELS,
} from '~/const/car'
import type { Car } from '~/types/car'

const { car } = defineProps<{
  car: Car
}>()

const details = computed(() => [
  {
    label: 'Тип кузова',
    value: BODY_TYPE_LABELS[car.bodyType],
  },
  {
    label: 'Количество мест',
    value: String(car.seatsCount),
  },
  {
    label: 'Двигатель',
    value: `${car.engine.type}, ${car.engine.power} л.с.`,
  },
  {
    label: 'Трансмиссия',
    value: car.transmission.type,
  },
  {
    label: 'Тип сборки',
    value: ASSEMBLY_TYPE_LABELS[car.assemblyType],
  },
])
</script>

<template>
  <section class="car-details">
    <div
      v-for="item in details"
      :key="item.label"
      class="car-details__item"
    >
      <span class="car-details__label">{{ item.label }}</span>
      <strong class="car-details__value">{{ item.value }}</strong>
    </div>
  </section>
</template>

<style scoped lang="scss">
.car-details {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: rem(14);

  @include tablet {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include big-mobile {
    grid-template-columns: 1fr;
  }

  &__item {
    display: grid;
    gap: rem(8);
    padding: rem(18);
    border: 1px solid $color-border;
    border-radius: rem(8);
    background: $color-white;
  }

  &__label {
    color: $color-muted;
    font-size: rem(13);
    font-weight: 700;
  }

  &__value {
    color: $color-text;
    font-size: rem(18);
    line-height: 1.35;
  }
}
</style>
