<script setup lang="ts">
import { ref } from 'vue';
import {
	kPage,
	kNavbar,
	kNavbarBackLink,
	kSegmented,
	kSegmentedButton,
	kBlock,
	kBlockTitle
} from 'konsta/vue';

const router = useRouter();

const activeSegmented = ref(1);
</script>

<template>
	<k-page>
		<k-navbar title="Segmented Control">
			<template #left>
				<k-navbar-back-link @click="() => router.back()" />
			</template>
		</k-navbar>

		<k-block-title>Default Segmented</k-block-title>
		<k-block
			strong
			inset
			class="space-y-4"
		>
			<k-segmented>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>

			<k-segmented rounded>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>
		</k-block>

		<k-block-title>Raised Segmented</k-block-title>
		<k-block
			strong
			inset
			class="space-y-4"
		>
			<k-segmented raised>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>
			<k-segmented
				raised
				rounded
			>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>
		</k-block>

		<k-block-title>Outline</k-block-title>
		<k-block
			strong
			inset
			class="space-y-4"
		>
			<k-segmented outline>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>
			<k-segmented
				rounded
				outline
			>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>
		</k-block>

		<k-block-title>Strong Segmented</k-block-title>
		<k-block
			strong
			inset
			class="space-y-4"
		>
			<k-segmented strong>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>

			<k-segmented
				strong
				rounded
			>
				<k-segmented-button
					:active="activeSegmented === 1"
					@click="() => (activeSegmented = 1)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 2"
					@click="() => (activeSegmented = 2)"
				>
					Button
				</k-segmented-button>
				<k-segmented-button
					:active="activeSegmented === 3"
					@click="() => (activeSegmented = 3)"
				>
					Button
				</k-segmented-button>
			</k-segmented>
		</k-block>
	</k-page>
</template>
