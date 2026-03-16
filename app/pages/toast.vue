<script setup lang="ts">
import { ref } from 'vue';
import {
	kPage,
	kNavbar,
	kNavbarBackLink,
	kButton,
	kToast,
	kBlock
} from 'konsta/vue';

const router = useRouter();
const opened = ref({
	left: false,
	center: false,
	right: false
});
const openToast = (side: keyof typeof opened.value) => {
	// close other toast
	opened.value = { left: false, center: false, right: false };
	opened.value[side] = true;
};
</script>

<template>
	<k-page>
		<k-navbar title="Toast">
			<template #left>
				<k-navbar-back-link @click="() => router.back()" />
			</template>
		</k-navbar>

		<k-block
			strong
			inset
			class="flex flex-col gap-4"
		>
			<k-toast
				position="left"
				:opened="opened.left"
			>
				<template #button>
					<k-button
						clear
						rounded
						inline
						@click="() => (opened.left = false)"
					>
						Close
					</k-button>
				</template>
				<div class="shrink">
					Hello this is left toast!
				</div>
			</k-toast>
			<k-toast
				position="center"
				:opened="opened.center"
			>
				<template #button>
					<k-button
						clear
						rounded
						inline
						@click="() => (opened.center = false)"
					>
						Close
					</k-button>
				</template>
				<div class="shrink">
					Hello this is center toast!
				</div>
			</k-toast>
			<k-toast
				position="right"
				:opened="opened.right"
			>
				<template #button>
					<k-button
						clear
						rounded
						inline
						@click="() => (opened.right = false)"
					>
						Close
					</k-button>
				</template>
				<div class="shrink">
					Hello this is right toast!
				</div>
			</k-toast>
			<p>
				Toasts provide brief feedback about an operation through a message on
				the screen.
			</p>
			<p>
				<k-button
					rounded
					@click="() => openToast('left')"
				>
					Toast on Left
				</k-button>
			</p>
			<p>
				<k-button
					rounded
					@click="() => openToast('center')"
				>
					Toast on Center
				</k-button>
			</p>
			<p>
				<k-button
					rounded
					@click="() => openToast('right')"
				>
					Toast on Right
				</k-button>
			</p>
		</k-block>
	</k-page>
</template>
