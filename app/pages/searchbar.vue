<script setup lang="ts">
import { ref, watch } from 'vue';
import {
	kPage,
	kNavbar,
	kNavbarBackLink,
	kSearchbar,
	kList,
	kListItem
} from 'konsta/vue';

const router = useRouter();

const items = [
	{ title: 'FC Ajax' },
	{ title: 'FC Arsenal' },
	{ title: 'FC Athletic' },
	{ title: 'FC Barcelona' },
	{ title: 'FC Bayern München' },
	{ title: 'FC Bordeaux' },
	{ title: 'FC Borussia Dortmund' },
	{ title: 'FC Chelsea' },
	{ title: 'FC Galatasaray' },
	{ title: 'FC Juventus' },
	{ title: 'FC Liverpool' },
	{ title: 'FC Manchester City' },
	{ title: 'FC Manchester United' },
	{ title: 'FC Paris Saint-Germain' },
	{ title: 'FC Real Madrid' },
	{ title: 'FC Tottenham Hotspur' },
	{ title: 'FC Valencia' },
	{ title: 'FC West Ham United' }
];

const searchQuery = ref('');

const handleSearch = (e: Event) => {
	searchQuery.value = (e.target as HTMLInputElement).value;
};

const handleClear = () => {
	searchQuery.value = '';
};

const handleDisable = () => {
	console.log('Disable');
};

const filteredItems = ref(items);

watch(searchQuery, () => {
	filteredItems.value = searchQuery.value
		? items.filter(item =>
				item.title.toLowerCase().includes(searchQuery.value.toLowerCase())
			)
		: items;
});
</script>

<template>
	<k-page>
		<k-navbar title="Searchbar">
			<template #left>
				<k-navbar-back-link @click="() => router.back()" />
			</template>
			<template #subnavbar>
				<k-searchbar
					:value="searchQuery"
					disable-button
					disable-button-text="Cancel"
					@clear="handleClear"
					@disable="handleDisable"
					@input="handleSearch"
				/>
			</template>
		</k-navbar>
		<k-list
			strong
			inset
		>
			<k-list-item
				v-if="filteredItems.length === 0"
				title="Nothing found"
			/>
			<k-list-item
				v-for="item in filteredItems"
				:key="item.title"
				:title="item.title"
			/>
		</k-list>
	</k-page>
</template>
