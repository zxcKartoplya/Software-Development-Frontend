<script setup lang="ts">
import { ASSEMBLY_TYPE_LABELS, BODY_TYPE_LABELS } from '~/const/car'
import type { Car } from '~/types/car'

const { cars, isDeleting = false } = defineProps<{
	cars: Car[]
	isDeleting?: boolean
}>()

const emit = defineEmits<{
	'delete-car': [id: number]
}>()
</script>

<template>
	<div class="car-table">
		<div class="car-table__head">
			<span>Кузов</span>
			<span>Места</span>
			<span>Двигатель</span>
			<span>Трансмиссия</span>
			<span>Сборка</span>
			<span />
		</div>

		<article v-for="car in cars" :key="car.id" class="car-table__row">
			<NuxtLink class="car-table__main" :to="`/cars/${car.id}`">
				<strong>{{ BODY_TYPE_LABELS[car.bodyType] }}</strong>
				<span>ID {{ car.id }}</span>
			</NuxtLink>

			<span class="car-table__cell">{{ car.seatsCount }}</span>
			<span class="car-table__cell">
				{{ car.engine.type }}, {{ car.engine.power }} л.с.
			</span>
			<span class="car-table__cell">{{ car.transmission.type }}</span>
			<span class="car-table__badge">{{
				ASSEMBLY_TYPE_LABELS[car.assemblyType]
			}}</span>

			<div class="car-table__actions">
				<UButton
					color="neutral"
					icon="i-lucide-eye"
					size="sm"
					:to="`/cars/${car.id}`"
					variant="ghost"
					aria-label="Открыть"
				/>
				<UButton
					color="neutral"
					icon="i-lucide-pencil"
					size="sm"
					:to="`/cars/${car.id}/edit`"
					variant="ghost"
					aria-label="Редактировать"
				/>
				<UButton
					color="error"
					icon="i-lucide-trash-2"
					size="sm"
					:disabled="isDeleting"
					variant="ghost"
					aria-label="Удалить"
					@click="emit('delete-car', car.id)"
				/>
			</div>
		</article>
	</div>
</template>

<style scoped lang="scss">
.car-table {
	overflow: hidden;
	border: 1px solid $color-border;
	border-radius: rem(8);
	background: $color-white;

	&__head,
	&__row {
		display: grid;
		grid-template-columns: minmax(rem(150), 1.2fr) rem(80) minmax(
				rem(160),
				1fr
			) minmax(rem(130), 1fr) rem(120) rem(128);
		gap: rem(14);
		align-items: center;
		padding: rem(14) rem(16);

		@include tablet {
			grid-template-columns: 1fr rem(120);
		}
	}

	&__head {
		background: $color-surface;
		color: $color-muted;
		font-size: rem(12);
		font-weight: 800;
		text-transform: uppercase;

		@include tablet {
			display: none;
		}
	}

	&__row {
		border-top: 1px solid $color-border;

		&:first-of-type {
			border-top: 0;
		}

		@include tablet {
			align-items: start;
			grid-template-columns: 1fr;
		}
	}

	&__main {
		display: grid;
		gap: rem(4);
		color: $color-text;
		text-decoration: none;

		span {
			color: $color-muted;
			font-size: rem(12);
		}
	}

	&__cell {
		color: $color-text;
		font-size: rem(14);
	}

	&__badge {
		width: fit-content;
		border-radius: rem(8);
		background: $color-surface;
		color: $color-primary;
		font-size: rem(13);
		font-weight: 700;
		padding: rem(6) rem(10);
	}

	&__actions {
		display: flex;
		justify-content: flex-end;
		gap: rem(4);

		@include tablet {
			justify-content: flex-start;
		}
	}
}
</style>
