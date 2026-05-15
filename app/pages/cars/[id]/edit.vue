<script setup lang="ts">
import type { CarFormValues } from '~/types/car'
import { CarFactory } from '~/utils/carFactory'

const carStore = useCarStore()
const route = useRoute()
const router = useRouter()
const toast = useToast()

const carId = computed(() => String(route.params.id))
const formValues = computed(() => {
	if (!carStore.selectedCar) {
		return null
	}

	return CarFactory.formValues(carStore.selectedCar)
})

const updateCar = async (values: CarFormValues) => {
	try {
		const car = await carStore.updateCar(carId.value, values)

		toast.add({
			title: 'Автомобиль обновлен',
			description: `ID ${car.id}`,
			color: 'success',
		})

		await router.push(`/cars/${car.id}`)
	} catch (error) {
		void error
	}
}

onMounted(() => {
	carStore.fetchCar(carId.value)
})
</script>

<template>
	<section class="page">
		<div class="page__header">
			<div>
				<p class="page__eyebrow">Редактирование</p>
				<h1 class="page__title">Параметры автомобиля</h1>
			</div>
		</div>
		<UAlert
			v-if="carStore.errorMessage"
			color="error"
			icon="i-lucide-circle-alert"
			title="Ошибка"
			:description="carStore.errorMessage"
		/>

		<CarListSkeleton v-if="carStore.isLoading" />

		<CarForm
			v-else-if="formValues"
			:key="carStore.selectedCar?.id"
			:initial-values="formValues"
			:is-loading="carStore.isSaving"
			submit-label="Сохранить"
			@cancel="router.push(`/cars/${carId}`)"
			@submit-car="updateCar"
		/>

		<CarEmptyState v-else @create-car="router.push('/cars/create')" />
	</section>
</template>

<style scoped lang="scss"></style>
