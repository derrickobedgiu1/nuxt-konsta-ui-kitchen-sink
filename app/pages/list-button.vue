<script setup lang="ts">
import {
	kPage,
	kNavbar,
	kNavbarBackLink,
	kList,
	kListButton
} from 'konsta/vue';

const router = useRouter();
</script>

<template>
	<k-page>
		<k-navbar title="List Button">
			<template #left>
				<k-navbar-back-link @click="() => router.back()" />
			</template>
		</k-navbar>

		<k-list
			strong
			outline
		>
			<k-list-button>Button 1</k-list-button>
			<k-list-button>Button 2</k-list-button>
			<k-list-button>Button 3</k-list-button>
		</k-list>

		<k-list
			strong
			inset
		>
			<k-list-button>Button 1</k-list-button>
			<k-list-button>Button 2</k-list-button>
			<k-list-button>Button 3</k-list-button>
		</k-list>
		<k-list
			strong
			inset
		>
			<k-list-button class="k-color-brand-red">
				Red Button
			</k-list-button>
		</k-list>
	</k-page>
</template>
