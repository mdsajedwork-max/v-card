// Legal documents (privacy policy, terms of service, refund policy) on plain data, so scripts/check-legal.ts
// can test them in Node: starting drafts in both languages, a small safe formatter (## headings, - lists,
// **bold**, paragraphs; all text escaped first), and the rule for publishing.
// The app's pages for these say the text comes before launch; this is where it is written.
export const DOCS = ['privacy', 'terms', 'refund'] as const;
export type Doc = (typeof DOCS)[number];
export type Text = { title: string; body: string };
export const MIN_BODY = 80; // characters a published document needs in each language

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// Text to HTML: blank lines split blocks; "## " a heading, "- " lines a list, anything else a paragraph
export function render(body: string): string {
	return body
		.trim()
		.split(/\n\s*\n/)
		.map((block) => {
			const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
			if (!lines.length) return '';
			if (lines[0].startsWith('## ')) {
				const rest = lines.slice(1);
				return `<h3>${inline(lines[0].slice(3))}</h3>` + (rest.length ? render(rest.join('\n')) : '');
			}
			if (lines.every((l) => l.startsWith('- '))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
			return `<p>${lines.map(inline).join('<br>')}</p>`;
		})
		.join('');
}

export const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

// Problems that stop publishing, per language
export function publishProblems(doc: { en: Text; bn: Text }) {
	const out: { lang: 'en' | 'bn'; field: 'title' | 'body' }[] = [];
	for (const lang of ['en', 'bn'] as const) {
		if (!doc[lang].title.trim()) out.push({ lang, field: 'title' });
		if (doc[lang].body.trim().length < MIN_BODY) out.push({ lang, field: 'body' });
	}
	return out;
}

// ponytail: starting drafts written for the mock-up; replace with text approved by the business
export const SEED: Record<Doc, { en: Text; bn: Text }> = {
	privacy: {
		en: {
			title: 'Privacy policy',
			body: `V Card shares your profile when someone taps or scans your card. This policy explains what we collect and why.

## What we collect
- Your profile details: name, role, contact information and photo
- Taps and scans of your gear, so you can see your analytics
- Payment and delivery details for your orders

## How we use it
We use your information to show your profile, deliver your orders and improve V Card. We **do not sell** your personal information.

## Your choices
You can edit or hide any detail on your profile, turn off search and bumps, and ask us to delete your account at any time.`
		},
		bn: {
			title: 'গোপনীয়তা নীতি',
			body: `কেউ আপনার কার্ডে ট্যাপ বা স্ক্যান করলে V Card আপনার প্রোফাইল শেয়ার করে। আমরা কী সংগ্রহ করি এবং কেন, এই নীতিতে তা বলা আছে।

## আমরা যা সংগ্রহ করি
- আপনার প্রোফাইলের তথ্য: নাম, পদ, যোগাযোগ ও ছবি
- আপনার গিয়ারে ট্যাপ ও স্ক্যান, যাতে আপনি অ্যানালিটিক্স দেখতে পান
- অর্ডারের পেমেন্ট ও ডেলিভারির তথ্য

## আমরা যেভাবে ব্যবহার করি
আপনার প্রোফাইল দেখাতে, অর্ডার পৌঁছে দিতে এবং V Card উন্নত করতে আমরা তথ্য ব্যবহার করি। আমরা আপনার ব্যক্তিগত তথ্য **বিক্রি করি না**।

## আপনার পছন্দ
আপনি প্রোফাইলের যেকোনো তথ্য বদলাতে বা লুকাতে, সার্চ ও বাম্প বন্ধ করতে এবং যেকোনো সময় অ্যাকাউন্ট মুছে ফেলার অনুরোধ করতে পারেন।`
		}
	},
	terms: {
		en: {
			title: 'Terms of service',
			body: `By using V Card you agree to these terms.

## Your account
You are responsible for the information on your profile and for keeping your account secure.

## Gear and orders
- Cards, tags and keychains are made to order
- Prices are in taka and include VAT where it applies
- Delivery times are estimates

## Acceptable use
Do not use V Card to share content that is unlawful, misleading or harmful. We may suspend accounts that do.`
		},
		bn: {
			title: 'সেবার শর্তাবলি',
			body: `V Card ব্যবহার করে আপনি এই শর্তগুলোতে সম্মত হচ্ছেন।

## আপনার অ্যাকাউন্ট
আপনার প্রোফাইলের তথ্য এবং অ্যাকাউন্টের নিরাপত্তার দায়িত্ব আপনার।

## গিয়ার ও অর্ডার
- কার্ড, ট্যাগ ও কিচেইন অর্ডার অনুযায়ী তৈরি হয়
- দাম টাকায়, প্রযোজ্য ক্ষেত্রে ভ্যাটসহ
- ডেলিভারির সময় আনুমানিক

## গ্রহণযোগ্য ব্যবহার
বেআইনি, বিভ্রান্তিকর বা ক্ষতিকর কিছু শেয়ার করতে V Card ব্যবহার করবেন না। করলে আমরা অ্যাকাউন্ট স্থগিত করতে পারি।`
		}
	},
	refund: {
		en: {
			title: 'Refund and return policy',
			body: `We want you to love your V Card.

## Before it ships
You can cancel an order for a full refund until it is handed to the courier.

## After delivery
- If your gear arrives damaged or does not work, tell us within **7 days** for a free replacement
- Cards printed with your details cannot be returned for a change of mind

## How refunds are paid
Refunds go back to the payment method you used, usually within 7 working days. Cash on delivery orders are refunded by bKash or Nagad.`
		},
		bn: {
			title: 'রিফান্ড ও রিটার্ন নীতি',
			body: `আমরা চাই আপনার V Card আপনার পছন্দ হোক।

## পাঠানোর আগে
কুরিয়ারের কাছে দেওয়ার আগ পর্যন্ত অর্ডার বাতিল করলে পুরো টাকা ফেরত পাবেন।

## ডেলিভারির পরে
- গিয়ার ক্ষতিগ্রস্ত হয়ে এলে বা কাজ না করলে **৭ দিনের** মধ্যে জানালে বিনামূল্যে বদলে দেওয়া হবে
- আপনার তথ্য ছাপানো কার্ড মত বদলালে ফেরত নেওয়া হয় না

## রিফান্ড যেভাবে দেওয়া হয়
যে মাধ্যমে পেমেন্ট করেছেন সেখানেই টাকা ফেরত যায়, সাধারণত ৭ কর্মদিবসের মধ্যে। ক্যাশ অন ডেলিভারির অর্ডারের টাকা বিকাশ বা নগদে ফেরত দেওয়া হয়।`
		}
	}
};
