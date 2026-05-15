<script setup lang="ts">
const navigation = [
	{
		label: 'Автомобили',
		to: '/cars',
	},
	{
		label: 'Создать',
		to: '/cars/create',
	},
]
</script>

<template>
	<div class="default-layout">
		<header class="default-layout__header">
			<NuxtLink class="default-layout__brand" to="/cars">
				Auto Registry
			</NuxtLink>

			<nav class="default-layout__nav">
				<NuxtLink
					v-for="item in navigation"
					:key="item.to"
					class="default-layout__nav-link"
					active-class="default-layout__nav-link--active"
					:to="item.to"
				>
					{{ item.label }}
				</NuxtLink>
			</nav>
		</header>

		<main class="default-layout__main">
			<slot />
		</main>
	</div>
</template>

<style scoped lang="scss">
.default-layout {
	min-height: 100vh;
	background: $color-page;
	color: $color-text;

	&__header {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: rem(24);
		padding: rem(18) max(rem(20), calc((100vw - rem(1180)) / 2));
		border-bottom: 1px solid $color-border;
		background: rgba($color-white, 0.92);
		backdrop-filter: blur(12px);

		@include big-mobile {
			align-items: flex-start;
			flex-direction: column;
			gap: rem(14);
		}
	}

	&__brand {
		color: $color-text;
		font-size: rem(18);
		font-weight: 700;
		text-decoration: none;
	}

	&__nav {
		display: flex;
		gap: rem(8);
	}

	&__nav-link {
		border-radius: rem(8);
		color: $color-muted;
		font-size: rem(14);
		font-weight: 600;
		padding: rem(8) rem(12);
		text-decoration: none;
		transition:
			background 0.2s ease,
			color 0.2s ease;

		&:hover,
		&--active {
			background: $color-surface;
			color: $color-text;
		}
	}

	&__main {
		width: min(100%, rem(1180));
		margin: 0 auto;
		padding: rem(32) rem(20) rem(56);
	}
}
</style>
