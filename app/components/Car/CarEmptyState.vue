<script setup lang="ts">
const emit = defineEmits<{
  'create-car': []
}>()
</script>

<template>
  <section class="car-empty-state">
    <div class="car-empty-state__content">
      <p class="car-empty-state__title">
        Автомобили не найдены
      </p>
      <p class="car-empty-state__description">
        Создайте первую запись или измените фильтр по типу кузова.
      </p>
    </div>

    <UButton
      color="primary"
      icon="i-lucide-plus"
      @click="emit('create-car')"
    >
      Добавить автомобиль
    </UButton>
  </section>
</template>

<style scoped lang="scss">
.car-empty-state {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: rem(20);
  padding: rem(28);
  border: 1px dashed $color-border;
  border-radius: rem(8);
  background: $color-white;

  @include big-mobile {
    align-items: stretch;
    flex-direction: column;
  }

  &__title {
    margin: 0;
    color: $color-text;
    font-size: rem(18);
    font-weight: 700;
  }

  &__description {
    margin: rem(6) 0 0;
    color: $color-muted;
    font-size: rem(14);
  }
}
</style>
