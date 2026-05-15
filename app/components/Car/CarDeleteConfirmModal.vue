<script setup lang="ts">
import { ASSEMBLY_TYPE_LABELS, BODY_TYPE_LABELS } from '~/const/car'
import type { Car } from '~/types/car'

const {
	modelValue,
	car = null,
	isLoading = false,
} = defineProps<{
	modelValue: boolean
	car?: Car | null
	isLoading?: boolean
}>()

const emit = defineEmits<{
	'update:model-value': [value: boolean]
	confirm: []
}>()
</script>

<template>
	<UModal :open="modelValue" @update:open="emit('update:model-value', $event)">
		<template #content>
			<div class="car-delete-modal">
				<h2 class="car-delete-modal__title">Удалить автомобиль?</h2>
				<p v-if="car" class="car-delete-modal__description">
					{{ BODY_TYPE_LABELS[car.bodyType] }},
					{{ ASSEMBLY_TYPE_LABELS[car.assemblyType] }} сборка. Действие нельзя
					отменить.
				</p>

				<div class="car-delete-modal__actions">
					<UButton
						color="neutral"
						:disabled="isLoading"
						variant="soft"
						@click="emit('update:model-value', false)"
					>
						Отмена
					</UButton>
					<UButton color="error" :loading="isLoading" @click="emit('confirm')">
						Удалить
					</UButton>
				</div>
			</div>
		</template>
	</UModal>
</template>

<style scoped lang="scss">
.car-delete-modal {
	display: grid;
	gap: rem(18);
	padding: rem(24);

	&__title {
		margin: 0;
		color: $color-text;
		font-size: rem(20);
		font-weight: 760;
	}

	&__description {
		margin: 0;
		color: $color-muted;
		line-height: 1.5;
	}

	&__actions {
		display: flex;
		justify-content: flex-end;
		gap: rem(10);
	}
}
</style>
