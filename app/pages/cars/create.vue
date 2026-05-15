<script setup lang="ts">
import { DEFAULT_CAR_FORM_VALUES } from '~/const/car'
import type { CarFormValues } from '~/types/car'

const carStore = useCarStore()
const toast = useToast()
const router = useRouter()

const createCar = async (values: CarFormValues) => {
  try {
    const car = await carStore.createCar(values)

    toast.add({
      title: 'Автомобиль создан',
      description: `ID ${car.id}`,
      color: 'success',
    })

    await router.push(`/cars/${car.id}`)
  } catch (error) {
    void error
  }
}
</script>

<template>
  <section class="page">
    <div class="page__header">
      <div>
        <p class="page__eyebrow">
          Новая запись
        </p>
        <h1 class="page__title">
          Создание автомобиля
        </h1>
      </div>
    </div>

    <CarForm
      :initial-values="DEFAULT_CAR_FORM_VALUES"
      :is-loading="carStore.isSaving"
      submit-label="Создать"
      @cancel="router.push('/cars')"
      @submit-car="createCar"
    />

    <UAlert
      v-if="carStore.errorMessage"
      color="error"
      icon="i-lucide-circle-alert"
      title="Ошибка"
      :description="carStore.errorMessage"
    />
  </section>
</template>

<style scoped lang="scss">
</style>
