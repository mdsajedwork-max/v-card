// Each card design's description and specs, copied from the landing page (../neos-vcard i18n `variants`),
// in English and Bangla.
import type { Finish } from '#lib/NfcCard.svelte';

type Spec = { desc: string; specs: [string, string][] };

export const cardSpecs: Record<'en' | 'bn', Record<Finish, Spec>> = {
	en: {
		matte: { desc: 'Our everyday card. Smooth, quiet and built to last.', specs: [['Material', 'Soft-touch PVC'], ['Finish', 'Matte'], ['Thickness', '0.76 mm'], ['Print', 'UV full colour']] },
		ember: { desc: 'Brushed metal in brand orange. Heavy in the hand.', specs: [['Material', 'Stainless steel'], ['Finish', 'Anodised orange'], ['Weight', '14 g'], ['Print', 'Laser engraved']] },
		peach: { desc: 'Light and soft in tone, made from recycled plastic.', specs: [['Material', 'Recycled PVC'], ['Finish', 'Satin'], ['Thickness', '0.76 mm'], ['Print', 'UV full colour']] },
		sun: { desc: 'Brushed gold that catches the light every time you tap.', specs: [['Material', 'Stainless steel'], ['Finish', 'Brushed gold'], ['Weight', '14 g'], ['Print', 'Laser engraved']] },
		umber: { desc: 'Natural wood grain. Every card is slightly different.', specs: [['Material', 'Bamboo'], ['Finish', 'Natural oil'], ['Thickness', '1 mm'], ['Print', 'Laser engraved']] }
	},
	bn: {
		matte: { desc: 'প্রতিদিনের কার্ড। মসৃণ, শান্ত, টেকসই।', specs: [['ম্যাটেরিয়াল', 'সফট-টাচ PVC'], ['ফিনিশ', 'ম্যাট'], ['পুরুত্ব', '০.৭৬ মিমি'], ['প্রিন্ট', 'UV ফুল কালার']] },
		ember: { desc: 'ব্র্যান্ড কমলা রঙের ব্রাশড মেটাল। হাতে ভারী অনুভূতি।', specs: [['ম্যাটেরিয়াল', 'স্টেইনলেস স্টিল'], ['ফিনিশ', 'অ্যানোডাইজড কমলা'], ['ওজন', '১৪ গ্রাম'], ['প্রিন্ট', 'লেজার এনগ্রেভড']] },
		peach: { desc: 'হালকা ও নরম রঙ, রিসাইকেলড প্লাস্টিকে তৈরি।', specs: [['ম্যাটেরিয়াল', 'রিসাইকেলড PVC'], ['ফিনিশ', 'স্যাটিন'], ['পুরুত্ব', '০.৭৬ মিমি'], ['প্রিন্ট', 'UV ফুল কালার']] },
		sun: { desc: 'ব্রাশড গোল্ড, প্রতিটি ট্যাপে আলো ধরে।', specs: [['ম্যাটেরিয়াল', 'স্টেইনলেস স্টিল'], ['ফিনিশ', 'ব্রাশড গোল্ড'], ['ওজন', '১৪ গ্রাম'], ['প্রিন্ট', 'লেজার এনগ্রেভড']] },
		umber: { desc: 'প্রাকৃতিক কাঠের দানা। প্রতিটি কার্ড একটু আলাদা।', specs: [['ম্যাটেরিয়াল', 'বাঁশ'], ['ফিনিশ', 'প্রাকৃতিক তেল'], ['পুরুত্ব', '১ মিমি'], ['প্রিন্ট', 'লেজার এনগ্রেভড']] }
	}
};
