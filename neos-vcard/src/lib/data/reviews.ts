import type { Finish } from '#lib/components/ui/NfcCard.svelte';

// Sample customer reviews (placeholders, labelled "Sample reviews" in the UI). Quotes and roles live in
// i18n `reviews` (same order); one quote is in Bangla in both languages, as a local customer would write it.
export const reviews: { name: string; rating: number; finish: Finish }[] = [
	{ name: 'Farzana Akter', rating: 5, finish: 'ember' },
	{ name: 'Arif Hossain', rating: 5, finish: 'peach' },
	{ name: 'Nusrat Jahan', rating: 5, finish: 'umber' },
	{ name: 'Sabbir Ahmed', rating: 4, finish: 'sun' },
	{ name: 'Rafiq Islam', rating: 5, finish: 'matte' },
	{ name: 'Tahmid Rahman', rating: 5, finish: 'matte' }
];
