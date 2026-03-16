<script setup lang="ts">
import { watch } from 'vue';
import { kApp } from 'konsta/vue';
import { useTheme } from '~/composables/useTheme';

const { dark, theme, vibrant, monochrome, brandColor } = useTheme();

watch(dark, (val) => {
	document.documentElement.classList.toggle('dark', val);
}, { immediate: true });

watch(vibrant, (val) => {
	document.documentElement.classList.toggle('k-md-vibrant', val);
}, { immediate: true });

watch(monochrome, (val) => {
	document.documentElement.classList.toggle('k-md-monochrome', val);
}, { immediate: true });

watch(brandColor, (val, oldVal) => {
	if (oldVal) document.documentElement.classList.remove(oldVal);
	if (val) document.documentElement.classList.add(val);
}, { immediate: true });
</script>

<template>
	<k-app
		safe-areas
		:theme="theme"
		:dark="dark"
	>
		<NuxtPage />
	</k-app>
</template>
