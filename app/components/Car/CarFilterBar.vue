<script setup lang="ts">
import { BODY_TYPE_FILTER_OPTIONS } from '~/const/car'
import type { BodyType } from '~/types/car'

const { modelValue, disabled = false } = defineProps<{
  modelValue: BodyType | 'all'
  disabled?: boolean
}>()

const emit = defineEmits<{
  'update:model-value': [value: BodyType | 'all']
}>()

const updateModelValue = (value: string) => {
  emit('update:model-value', value as BodyType | 'all')
}
</script>

<template>
  <div class="car-filter-bar">
    <label
      class="car-filter-bar__label"
      for="body-type-filter"
    >
      Тип кузова
    </label>

    <USelect
      id="body-type-filter"
      class="car-filter-bar__select"
      :disabled="disabled"
      :items="BODY_TYPE_FILTER_OPTIONS"
      :model-value="modelValue"
      @update:model-value="updateModelValue"
    />
  </div>
</template>

<style scoped lang="scss">
.car-filter-bar {
  display: flex;
  align-items: center;
  gap: rem(12);

  @include big-mobile {
    align-items: stretch;
    flex-direction: column;
  }

  &__label {
    color: $color-muted;
    font-size: rem(14);
    font-weight: 600;
  }

  &__select {
    width: rem(220);

    @include big-mobile {
      width: 100%;
    }
  }
}
</style>
