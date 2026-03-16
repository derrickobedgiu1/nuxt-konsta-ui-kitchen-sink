<script setup lang="ts">
import { ref } from 'vue';
import {
	kPage,
	kNavbar,
	kBlockTitle,
	kList,
	kListItem,
	kRadio,
	kToggle,
	kLink,
	kPopover
} from 'konsta/vue';
import DemoIcon from '~/components/DemoIcon.vue';
import { useTheme } from '~/composables/useTheme';

const { dark, theme, vibrant, monochrome, brandColor } = useTheme();
const colorPickerOpened = ref(false);

const setBrandColor = (color: string) => {
	brandColor.value = color;
	colorPickerOpened.value = false;
};

const routes = [
	{ path: '/action-sheet', title: 'Action Sheet' },
	{ path: '/badge', title: 'Badge' },
	{ path: '/breadcrumbs', title: 'Breadcrumbs' },
	{ path: '/buttons', title: 'Buttons' },
	{ path: '/cards', title: 'Cards' },
	{ path: '/checkbox', title: 'Checkbox' },
	{ path: '/chips', title: 'Chips' },
	{ path: '/contacts-list', title: 'Contacts List' },
	{ path: '/content-block', title: 'Content Block' },
	{ path: '/data-table', title: 'Data Table' },
	{ path: '/dialog', title: 'Dialog' },
	{ path: '/fab', title: 'Fab' },
	{ path: '/form-inputs', title: 'Form Inputs' },
	{ path: '/list', title: 'List' },
	{ path: '/list-button', title: 'List Button' },
	{ path: '/menu-list', title: 'Menu List' },
	{ path: '/messages', title: 'Messages' },
	{ path: '/navbar', title: 'Navbar' },
	{ path: '/notification', title: 'Notification' },
	{ path: '/popover', title: 'Popover' },
	{ path: '/popup', title: 'Popup' },
	{ path: '/preloader', title: 'Preloader' },
	{ path: '/progressbar', title: 'Progressbar' },
	{ path: '/radio', title: 'Radio' },
	{ path: '/range-slider', title: 'Range Slider' },
	{ path: '/searchbar', title: 'Searchbar' },
	{ path: '/segmented-control', title: 'Segmented Control' },
	{ path: '/sheet-modal', title: 'Sheet Modal' },
	{ path: '/side-panels', title: 'Side Panels' },
	{ path: '/stepper', title: 'Stepper' },
	{ path: '/subnavbar', title: 'Subnavbar' },
	{ path: '/tabbar', title: 'Tabbar' },
	{ path: '/toast', title: 'Toast' },
	{ path: '/toggle', title: 'Toggle' },
	{ path: '/toolbar', title: 'Toolbar' }
].sort((a, b) => (a.title > b.title ? 1 : -1));
</script>

<template>
	<k-page>
		<k-navbar
			title="Konsta UI"
			large
			transparent
			center-title
		/>

		<k-block-title>Theme</k-block-title>
		<k-list
			strong
			inset
		>
			<k-list-item
				label
				title="iOS Theme"
			>
				<template #media>
					<k-radio
						component="div"
						:checked="theme === 'ios'"
						@change="() => (theme = 'ios')"
					/>
				</template>
			</k-list-item>
			<k-list-item
				label
				title="Material Theme"
			>
				<template #media>
					<k-radio
						component="div"
						:checked="theme === 'material'"
						@change="() => (theme = 'material')"
					/>
				</template>
			</k-list-item>
		</k-list>
		<k-list
			strong
			inset
		>
			<k-list-item
				title="Dark Mode"
				label
			>
				<template #after>
					<k-toggle
						component="div"
						:checked="dark"
						@change="() => (dark = !dark)"
					/>
				</template>
			</k-list-item>

			<k-list-item
				title="Color Theme"
				link
				@click="() => (colorPickerOpened = true)"
			>
				<template #after>
					<div class="w-6 h-6 rounded-full bg-primary home-color-picker" />
				</template>
			</k-list-item>

			<template v-if="theme === 'material'">
				<k-list-item
					title="Vibrant Colors"
					label
				>
					<template #after>
						<k-toggle
							component="div"
							:checked="vibrant"
							@change="() => (vibrant = !vibrant)"
						/>
					</template>
				</k-list-item>
				<k-list-item
					title="Monochrome"
					label
				>
					<template #after>
						<k-toggle
							component="div"
							:checked="monochrome"
							@change="() => (monochrome = !monochrome)"
						/>
					</template>
				</k-list-item>
			</template>
		</k-list>
		<k-popover
			:opened="colorPickerOpened"
			class="w-auto"
			target=".home-color-picker"
			@backdropclick="() => (colorPickerOpened = false)"
		>
			<div class="grid grid-cols-4 py-2 ios:px-2">
				<k-link
					class="overflow-hidden h-12 w-12"
					@click="() => setBrandColor('')"
				>
					<span class="bg-brand-primary w-6 h-6 rounded-full" />
				</k-link>
				<k-link
					class="overflow-hidden h-12 w-12"
					@click="() => setBrandColor('k-color-brand-red')"
				>
					<span class="bg-brand-red w-6 h-6 rounded-full" />
				</k-link>
				<k-link
					class="overflow-hidden h-12 w-12"
					@click="() => setBrandColor('k-color-brand-green')"
				>
					<span class="bg-brand-green w-6 h-6 rounded-full" />
				</k-link>
				<k-link
					class="overflow-hidden h-12 w-12"
					@click="() => setBrandColor('k-color-brand-yellow')"
				>
					<span class="bg-brand-yellow w-6 h-6 rounded-full" />
				</k-link>
				<k-link
					class="overflow-hidden h-12 w-12"
					@click="() => setBrandColor('k-color-brand-purple')"
				>
					<span class="bg-brand-purple w-6 h-6 rounded-full" />
				</k-link>
				<k-link
					class="overflow-hidden h-12 w-12"
					@click="() => setBrandColor('k-color-brand-orange')"
				>
					<span class="bg-brand-orange w-6 h-6 rounded-full" />
				</k-link>
				<k-link
					class="overflow-hidden h-12 w-12"
					@click="() => setBrandColor('k-color-brand-teal')"
				>
					<span class="bg-brand-teal w-6 h-6 rounded-full" />
				</k-link>
			</div>
		</k-popover>

		<k-block-title>Components</k-block-title>
		<k-list
			strong
			inset
		>
			<k-list-item
				v-for="route in routes"
				:key="route.path"
				:title="route.title"
				link
				@click="navigateTo(route.path)"
			>
				<template #media>
					<demo-icon />
				</template>
			</k-list-item>
		</k-list>
	</k-page>
</template>
