<script setup lang="ts">
import { ref } from 'vue';
import {
	kPage,
	kNavbar,
	kNavbarBackLink,
	kList,
	kListItem,
	kToggle
} from 'konsta/vue';

const router = useRouter();
const checked1 = ref(true);
const checked2 = ref(true);
const checked3 = ref(true);
const checked4 = ref(true);
</script>

<template>
	<k-page>
		<k-navbar title="Toggle">
			<template #left>
				<k-navbar-back-link @click="() => router.back()" />
			</template>
		</k-navbar>

		<k-list
			strong
			inset
		>
			<k-list-item
				label
				title="Item 1"
			>
				<template #after>
					<k-toggle
						component="div"
						class="-my-1"
						:checked="checked1"
						@change="() => (checked1 = !checked1)"
					/>
				</template>
			</k-list-item>
			<k-list-item
				label
				title="Item 2"
			>
				<template #after>
					<k-toggle
						component="div"
						class="-my-1 k-color-brand-red"
						:checked="checked2"
						@change="() => (checked2 = !checked2)"
					/>
				</template>
			</k-list-item>
			<k-list-item
				label
				title="Item 3"
			>
				<template #after>
					<k-toggle
						component="div"
						class="-my-1 k-color-brand-green"
						:checked="checked3"
						@change="() => (checked3 = !checked3)"
					/>
				</template>
			</k-list-item>
			<k-list-item
				label
				title="Item 4"
			>
				<template #after>
					<k-toggle
						component="div"
						class="-my-1 k-color-brand-yellow"
						:checked="checked4"
						@change="() => (checked4 = !checked4)"
					/>
				</template>
			</k-list-item>
		</k-list>
	</k-page>
</template>
