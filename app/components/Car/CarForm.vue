<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { Field, useForm } from 'vee-validate'
import { z } from 'zod'
import {
	ASSEMBLY_TYPE_OPTIONS,
	BODY_TYPE_OPTIONS,
	DEFAULT_CAR_FORM_VALUES,
} from '~/const/car'
import { ASSEMBLY_TYPES, BODY_TYPES, type CarFormValues } from '~/types/car'

const {
	initialValues = DEFAULT_CAR_FORM_VALUES,
	submitLabel,
	isLoading = false,
	isDisabled = false,
} = defineProps<{
	initialValues?: CarFormValues
	submitLabel: string
	isLoading?: boolean
	isDisabled?: boolean
}>()

const emit = defineEmits<{
	'submit-car': [values: CarFormValues]
	cancel: []
}>()

const schema = toTypedSchema(
	z.object({
		bodyType: z.enum(BODY_TYPES),
		seatsCount: z
			.number()
			.int()
			.min(1, 'Минимум 1 место')
			.max(9, 'Максимум 9 мест'),
		engineType: z.string().trim().min(1, 'Укажите тип двигателя'),
		enginePower: z
			.number()
			.int()
			.min(1, 'Укажите мощность')
			.max(2000, 'Проверьте мощность'),
		transmissionType: z.string().trim().min(1, 'Укажите тип трансмиссии'),
		assemblyType: z.enum(ASSEMBLY_TYPES),
	}),
)

const { errors, handleSubmit } = useForm<CarFormValues>({
	validationSchema: schema,
	initialValues,
	validateOnMount: true,
})

const submit = handleSubmit(values => {
	emit('submit-car', values)
})

const castNumber = (value: string | number) => Number(value)
</script>

<template>
	<form class="car-form" @submit.prevent="submit">
		<div class="car-form__grid">
			<Field v-slot="{ field, handleChange }" name="seatsCount">
				<UFormField label="Количество мест" :error="errors.seatsCount">
					<UInput
						min="1"
						max="9"
						type="number"
						:disabled="isDisabled || isLoading"
						:model-value="field.value"
						@update:model-value="handleChange(castNumber($event))"
					/>
				</UFormField>
			</Field>

			<Field v-slot="{ field, handleChange }" name="engineType">
				<UFormField label="Тип двигателя" :error="errors.engineType">
					<UInput
						:disabled="isDisabled || isLoading"
						:model-value="field.value"
						@update:model-value="handleChange"
					/>
				</UFormField>
			</Field>

			<Field v-slot="{ field, handleChange }" name="enginePower">
				<UFormField label="Мощность, л.с." :error="errors.enginePower">
					<UInput
						min="1"
						max="2000"
						type="number"
						:disabled="isDisabled || isLoading"
						:model-value="field.value"
						@update:model-value="handleChange(castNumber($event))"
					/>
				</UFormField>
			</Field>

			<Field v-slot="{ field, handleChange }" name="transmissionType">
				<UFormField label="Трансмиссия" :error="errors.transmissionType">
					<UInput
						:disabled="isDisabled || isLoading"
						:model-value="field.value"
						@update:model-value="handleChange"
					/>
				</UFormField>
			</Field>

			<Field v-slot="{ field, handleChange }" name="bodyType">
				<UFormField label="Тип кузова" :error="errors.bodyType">
					<USelect
						:disabled="isDisabled || isLoading"
						:items="BODY_TYPE_OPTIONS"
						:model-value="field.value"
						@update:model-value="handleChange"
					/>
				</UFormField>
			</Field>

			<Field v-slot="{ field, handleChange }" name="assemblyType">
				<UFormField label="Тип сборки" :error="errors.assemblyType">
					<USelect
						:disabled="isDisabled || isLoading"
						:items="ASSEMBLY_TYPE_OPTIONS"
						:model-value="field.value"
						@update:model-value="handleChange"
					/>
				</UFormField>
			</Field>
		</div>

		<p v-if="Object.keys(errors).length" class="car-form__error">
			Проверьте поля формы перед сохранением.
		</p>

		<div class="car-form__actions">
			<UButton
				color="neutral"
				:disabled="isLoading"
				type="button"
				variant="soft"
				@click="emit('cancel')"
			>
				Отмена
			</UButton>
			<UButton
				color="primary"
				icon="i-lucide-save"
				:disabled="isDisabled"
				:loading="isLoading"
				type="submit"
			>
				{{ submitLabel }}
			</UButton>
		</div>
	</form>
</template>

<style scoped lang="scss">
.car-form {
	display: grid;
	gap: rem(20);
	padding: rem(24);
	border: 1px solid $color-border;
	border-radius: rem(8);
	background: $color-white;

	&__grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: rem(18);

		@include big-mobile {
			grid-template-columns: 1fr;
		}
	}

	&__error {
		margin: 0;
		color: $color-danger;
		font-size: rem(14);
		font-weight: 600;
	}

	&__actions {
		display: flex;
		justify-content: flex-end;
		gap: rem(10);

		@include big-mobile {
			flex-direction: column-reverse;
		}
	}
}
</style>
