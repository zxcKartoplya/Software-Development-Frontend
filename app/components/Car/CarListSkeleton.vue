<script setup lang="ts">
</script>

<template>
  <div class="car-list-skeleton">
    <USkeleton
      v-for="item in 5"
      :key="item"
      class="car-list-skeleton__row"
    />
  </div>
</template>

<style scoped lang="scss">
.car-list-skeleton {
  display: grid;
  gap: rem(10);

  &__row {
    height: rem(56);
    border-radius: rem(8);
  }
}
</style>
