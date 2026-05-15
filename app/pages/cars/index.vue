<script setup lang="ts">
import type { BodyType, Car } from '~/types/car'

const carStore = useCarStore()
const toast = useToast()
const router = useRouter()

const selectedBodyType = computed({
	get: () => carStore.filters.bodyType,
	set: (value: BodyType | 'all') => {
		carStore.setBodyTypeFilter(value)
	},
})

const deleteCar = async (id: number) => {
	await carStore.deleteCar(id)
	await carStore.fetchCars()
}

onMounted(() => {
	carStore.fetchCars()
})
</script>

<template>
	<section class="page cars-page">
		<div class="page__header cars-page__header">
			<div>
				<p class="page__eyebrow">Каталог</p>
				<h1 class="page__title">Автомобили</h1>
				<p class="page__description">
					Управление автомобилями, параметрами двигателя, трансмиссии и типом
					сборки.
				</p>
			</div>

			<UButton icon="i-lucide-plus" to="/cars/create"> Добавить </UButton>
		</div>

		<div class="cars-page__toolbar">
			<CarFilterBar v-model="selectedBodyType" :disabled="carStore.isLoading" />
		</div>

		<CarListSkeleton v-if="carStore.isLoading" />

		<CarTable
			v-else-if="carStore.hasCars"
			:cars="carStore.filteredCars"
			:is-deleting="carStore.isDeleting"
			@delete-car="deleteCar"
		/>

		<CarEmptyState v-else @create-car="router.push('/cars/create')" />
	</section>
</template>

<style scoped lang="scss">
.cars-page {
	&__header {
		@include big-mobile {
			align-items: stretch;
			flex-direction: column;
		}
	}

	&__toolbar {
		display: flex;
		justify-content: flex-end;
	}
}
</style>
