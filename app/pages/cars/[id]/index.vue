<script setup lang="ts">
const carStore = useCarStore()
const route = useRoute()
const router = useRouter()
const toast = useToast()

const carId = computed(() => String(route.params.id))
const isDeleteModalOpen = ref(false)

const deleteCar = async () => {
	if (!carStore.selectedCar) {
		return
	}

	try {
		await carStore.deleteCar(carStore.selectedCar.id)

		toast.add({
			title: 'Автомобиль удален',
			color: 'success',
		})

		await router.push('/cars')
	} catch (error) {
		void error
	}
}

onMounted(() => {
	carStore.fetchCar(carId.value)
})
</script>

<template>
	<section class="page car-page">
		<div class="page__header car-page__header">
			<div>
				<p class="page__eyebrow">Детали</p>
				<h1 class="page__title">Автомобиль</h1>
			</div>

			<div v-if="carStore.selectedCar" class="car-page__actions">
				<UButton
					color="neutral"
					icon="i-lucide-arrow-left"
					to="/cars"
					variant="soft"
				>
					Назад
				</UButton>
				<UButton
					icon="i-lucide-pencil"
					:to="`/cars/${carStore.selectedCar.id}/edit`"
				>
					Редактировать
				</UButton>
				<UButton
					color="error"
					icon="i-lucide-trash-2"
					variant="soft"
					@click="isDeleteModalOpen = true"
				>
					Удалить
				</UButton>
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

		<CarDetails v-else-if="carStore.selectedCar" :car="carStore.selectedCar" />

		<CarEmptyState v-else @create-car="router.push('/cars/create')" />

		<CarDeleteConfirmModal
			v-model="isDeleteModalOpen"
			:car="carStore.selectedCar"
			:is-loading="carStore.isDeleting"
			@confirm="deleteCar"
		/>
	</section>
</template>

<style scoped lang="scss">
.car-page {
	&__header {
		@include big-mobile {
			align-items: stretch;
			flex-direction: column;
		}
	}

	&__actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: rem(8);

		@include big-mobile {
			justify-content: flex-start;
		}
	}
}
</style>
