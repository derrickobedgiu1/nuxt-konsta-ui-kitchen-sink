<script setup lang="ts">
import {
	kPage,
	kNavbar,
	kNavbarBackLink,
	kChip,
	kBlock,
	kBlockTitle
} from 'konsta/vue';

const router = useRouter();

const onDelete = () => {
	console.log('Delete Chip');
};
</script>

<template>
	<k-page>
		<k-navbar title="Chips">
			<template #left>
				<k-navbar-back-link @click="() => router.back()" />
			</template>
		</k-navbar>

		<k-block-title>Chips With Text</k-block-title>
		<k-block
			strong
			inset
		>
			<k-chip class="m-0.5">
				Example Chip
			</k-chip>
			<k-chip class="m-0.5">
				Another Chip
			</k-chip>
			<k-chip class="m-0.5">
				One More Chip
			</k-chip>
			<k-chip class="m-0.5">
				Fourth Chip
			</k-chip>
			<k-chip class="m-0.5">
				Last One
			</k-chip>
		</k-block>

		<k-block-title>Outline Chips</k-block-title>
		<k-block
			strong
			inset
		>
			<k-chip
				outline
				class="m-0.5"
			>
				Example Chip
			</k-chip>
			<k-chip
				outline
				class="m-0.5"
			>
				Another Chip
			</k-chip>
			<k-chip
				outline
				class="m-0.5"
			>
				One More Chip
			</k-chip>
			<k-chip
				outline
				class="m-0.5"
			>
				Fourth Chip
			</k-chip>
			<k-chip
				outline
				class="m-0.5"
			>
				Last One
			</k-chip>
		</k-block>

		<k-block-title>Contact Chips</k-block-title>
		<k-block
			strong
			inset
		>
			<k-chip class="m-0.5">
				<template #media>
					<img
						alt="avatar"
						class="ios:h-7 material:h-6 rounded-full"
						src="https://cdn.framework7.io/placeholder/people-100x100-9.jpg"
					>
				</template>
				Jane Doe
			</k-chip>
			<k-chip class="m-0.5">
				<template #media>
					<img
						alt="avatar"
						class="ios:h-7 material:h-6 rounded-full"
						src="https://cdn.framework7.io/placeholder/people-100x100-3.jpg"
					>
				</template>
				John Doe
			</k-chip>
			<k-chip class="m-0.5">
				<template #media>
					<img
						alt="avatar"
						class="ios:h-7 material:h-6 rounded-full"
						src="https://cdn.framework7.io/placeholder/people-100x100-7.jpg"
					>
				</template>
				Adam Smith
			</k-chip>
		</k-block>

		<k-block-title>Deletable Chips / Tags</k-block-title>
		<k-block
			strong
			inset
		>
			<k-chip
				class="m-0.5"
				delete-button
				@delete="onDelete"
			>
				Example Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				delete-button
				@delete="onDelete"
			>
				<template #media>
					<img
						alt="avatar"
						class="ios:h-7 material:h-6 rounded-full"
						src="https://cdn.framework7.io/placeholder/people-100x100-7.jpg"
					>
				</template>
				Adam Smith
			</k-chip>
		</k-block>
		<k-block-title class="bg-b bg-b">
			Color Chips
		</k-block-title>
		<k-block
			strong
			inset
		>
			<k-chip
				class="m-0.5"
				:colors="{ fillBgIos: 'bg-red-500', fillBgMaterial: 'bg-red-500', fillTextIos: 'text-white', fillTextMaterial: 'text-white' }"
			>
				Red Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				:colors="{ fillBgIos: 'bg-green-500', fillBgMaterial: 'bg-green-500', fillTextIos: 'text-white', fillTextMaterial: 'text-white' }"
			>
				Green Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				:colors="{ fillBgIos: 'bg-blue-500', fillBgMaterial: 'bg-blue-500', fillTextIos: 'text-white', fillTextMaterial: 'text-white' }"
			>
				Blue Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				:colors="{ fillBgIos: 'bg-yellow-500', fillBgMaterial: 'bg-yellow-500', fillTextIos: 'text-white', fillTextMaterial: 'text-white' }"
			>
				Yellow Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				:colors="{ fillBgIos: 'bg-pink-500', fillBgMaterial: 'bg-pink-500', fillTextIos: 'text-white', fillTextMaterial: 'text-white' }"
			>
				Pink Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				outline
				:colors="{
					outlineBorderIos: 'border-red-500',
					outlineBorderMaterial: 'border-red-500',
					outlineTextIos: 'text-red-500',
					outlineTextMaterial: 'text-red-500'
				}"
			>
				Red Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				outline
				:colors="{
					outlineBorderIos: 'border-green-500',
					outlineBorderMaterial: 'border-green-500',
					outlineTextIos: 'text-green-500',
					outlineTextMaterial: 'text-green-500'
				}"
			>
				Green Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				outline
				:colors="{
					outlineBorderIos: 'border-blue-500',
					outlineBorderMaterial: 'border-blue-500',
					outlineTextIos: 'text-blue-500',
					outlineTextMaterial: 'text-blue-500'
				}"
			>
				Blue Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				outline
				:colors="{
					outlineBorderIos: 'border-yellow-500',
					outlineBorderMaterial: 'border-yellow-500',
					outlineTextIos: 'text-yellow-500',
					outlineTextMaterial: 'text-yellow-500'
				}"
			>
				Yellow Chip
			</k-chip>
			<k-chip
				class="m-0.5"
				outline
				:colors="{
					outlineBorderIos: 'border-pink-500',
					outlineBorderMaterial: 'border-pink-500',
					outlineTextIos: 'text-pink-500',
					outlineTextMaterial: 'text-pink-500'
				}"
			>
				Pink Chip
			</k-chip>
		</k-block>
	</k-page>
</template>
