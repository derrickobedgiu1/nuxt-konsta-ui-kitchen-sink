<script setup lang="ts">
import { Xmark } from 'framework7-icons/vue';
import { useTheme } from 'konsta/vue';

const theme = useTheme();
</script>

<template>
	<Xmark
		v-if="theme === 'ios'"
		class="size-5"
	/>
	<svg
		v-else
		viewBox="0 0 24 24"
		class="size-6"
	>
		<path
			d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
		/>
	</svg>
</template>
