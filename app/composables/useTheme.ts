import { ref } from 'vue';

type Theme = 'ios' | 'material';

const dark = ref(false);
const theme = ref<Theme>('ios');
const vibrant = ref(false);
const monochrome = ref(false);
const brandColor = ref('');

export function useTheme() {
	return { dark, theme, vibrant, monochrome, brandColor };
}
