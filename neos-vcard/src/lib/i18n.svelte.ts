// ponytail: flat dictionary, swap for a library if strings outgrow one file.
// Bangla strings are starter copy; native copywriter review required.
export type Lang = 'en' | 'bn';

const strings = {
	en: {
		skip: 'Skip to content',
		home: 'V Card home',
		nav_label: 'Main',
		lang_label: 'Language',
		menu_open: 'Open menu',
		menu_close: 'Close menu',
		sign_in: 'Sign in',
		order: 'Order a card',
		demo: 'See live demo',
		menus: [
			{
				label: 'Products',
				rows: [
					{ title: 'NFC cards', desc: 'Five finishes, one tap to share.' },
					{ title: 'Key ring', desc: 'Your profile on your keys.' },
					{ title: 'Card builder', desc: 'Design your card and see it live.' }
				]
			},
			{
				label: 'Solutions',
				rows: [
					{ title: 'Personal', desc: 'One card for your whole profile.' },
					{ title: 'Teams', desc: 'One brand across every card.' },
					{ title: 'Professionals', desc: 'For doctors, agents and sales.' }
				]
			},
			{
				label: 'Resources',
				rows: [
					{ title: 'Setup guide', desc: 'Get your card working in minutes.' },
					{ title: 'Help centre', desc: 'Answers to common questions.' },
					{ title: 'Blog', desc: 'Tips on networking and profiles.' }
				]
			}
		],
		// claim split so the key phrase can take the brand colour
		h1_claim: ['Your whole profile, ', 'one tap away.', ''],
		h1_more: 'Order, set up and share in minutes.',
		flip_card: 'Flip card',
		flip_hint_touch: 'Tap to flip',
		flip_hint_mouse: 'Click or drag to flip',
		showcase_claim: 'Five cards.',
		showcase_more: 'Each one its own material.',
		order_this: 'Order this card',
		one_time: 'one-time',
		shared: ['NFC chip', 'QR code backup', 'Works with any phone'],
		variants: [
			{
				name: 'Matte Black',
				material: 'Soft-touch matte PVC',
				desc: 'Our everyday card. Smooth, quiet and built to last.',
				specs: [['Material', 'Soft-touch PVC'], ['Finish', 'Matte'], ['Thickness', '0.76 mm'], ['Print', 'UV full colour']]
			},
			{
				name: 'Ember',
				material: 'Anodised metal',
				desc: 'Brushed metal in brand orange. Heavy in the hand.',
				specs: [['Material', 'Stainless steel'], ['Finish', 'Anodised orange'], ['Weight', '14 g'], ['Print', 'Laser engraved']]
			},
			{
				name: 'Peach',
				material: 'Recycled PVC',
				desc: 'Light and soft in tone, made from recycled plastic.',
				specs: [['Material', 'Recycled PVC'], ['Finish', 'Satin'], ['Thickness', '0.76 mm'], ['Print', 'UV full colour']]
			},
			{
				name: 'Sun',
				material: 'Gold-finish metal',
				desc: 'Brushed gold that catches the light every time you tap.',
				specs: [['Material', 'Stainless steel'], ['Finish', 'Brushed gold'], ['Weight', '14 g'], ['Print', 'Laser engraved']]
			},
			{
				name: 'Umber',
				material: 'Bamboo',
				desc: 'Natural wood grain. Every card is slightly different.',
				specs: [['Material', 'Bamboo'], ['Finish', 'Natural oil'], ['Thickness', '1 mm'], ['Print', 'Laser engraved']]
			}
		],
		nfc_claim: 'One tap.',
		nfc_more: "That's NFC.",
		nfc_body: 'A tiny chip and antenna in your card share your profile the moment a phone comes within reach.',
		nfc_facts: [
			{ stat: '4 cm', label: 'Tap range' },
			{ stat: '0', label: 'Apps or batteries needed' },
			{ stat: 'QR', label: 'Backup for any phone' }
		],
		nfc_art_label: 'Line drawing of a V Card showing the NFC antenna coil and chip inside.',
		feed_claim: ['Your network, ', 'always up to date.'],
		feed_more: "Every new role, opening and CV change from people you've tapped.",
		feed_types: [
			{ title: 'New roles', line: 'Someone you met starts a new job, and you see it.' },
			{ title: 'Openings', line: 'Connections share open positions at their company.' },
			{ title: 'CV updates', line: 'New skills, certificates and experience, as they are added.' }
		],
		feed_platforms: 'iOS · Android · Web',
		feed_cta: 'See the feed',
		feed_title: 'Feed',
		feed_posts: [
			{ tag: 'New role', text: 'Started as Senior Consultant at Square Hospitals', time: '2h' },
			{ tag: 'Hiring', text: 'Is hiring a Sales Executive in Dhaka', time: '5h' },
			{ tag: 'CV', text: 'Added LEED Accredited Professional to her CV', time: '1d' }
		],
		feed_list_label: 'Example updates in the V Card feed',
		how_claim: 'How it works.',
		how_more: 'One card, five ways to connect.',
		how_steps: [
			{ title: 'Tap the card', line: 'Tap your V Card on any NFC phone. No app, no friction, just instant contact.' },
			{ title: 'Mobile connect', line: "Touch phones to swap contacts and join each other's network." },
			{ title: 'Scan QR', line: 'No NFC? Scan the QR code to open the profile and see skills and experience.' },
			{ title: 'Save profile', line: 'Your profile opens in their browser. They save your contact in one tap.' },
			{ title: 'Update anytime', line: 'New job or number? Update it in the app; your card stays the same.' }
		],
		how_role: 'Role',
		how_role_old: 'Sales Manager',
		how_role_new: 'Head of Sales',
		biz_claim: ['Business intelligence, ', 'at your fingertips.'],
		biz_more: 'Every tap is a data point. See who, when and where people connect.',
		biz_tabs: ['Your analytics', 'Business portal'],
		biz_nav: ['Overview', 'Visitors', 'Leads', 'Talent'],
		biz_range: 'Last 30 days',
		biz_live: 'Live',
		biz_sample: 'Sample data',
		biz_kpis: [
			{ label: 'Profile views', sub: '+12% vs last month' },
			{ label: 'Location tracking', sub: '14 cities' },
			{ label: 'Contact saves', sub: '+8% vs last month' }
		],
		biz_global: 'Global',
		biz_chart: 'Profile views',
		biz_months: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
		biz_map: 'Top cities',
		biz_activity: 'Recent activity',
		biz_cols: ['Name', 'Action', 'City', 'Time'],
		biz_actions: ['Saved your contact', 'Viewed your profile', 'Tapped your card', 'Downloaded your CV'],
		biz_search: 'Sales · Dhaka',
		biz_chips: ['Sales', 'Dhaka', '5+ yrs'],
		biz_matches: '48 matches',
		biz_cand_cols: ['Name', 'Role', 'Experience', 'Top skills'],
		biz_years: 'yrs',
		biz_view: 'View CV',
		biz_cta1: 'See the dashboard',
		biz_cta2: 'For business',
		app_title: 'Neos V Card App.',
		app_more: ['Your taps, ', 'turned into a resume.'],
		app_body:
			'Our engine pulls your latest experience and milestones from your V Card profile into a recruiter-ready PDF.',
		app_stats: [
			{ label: 'ATS optimized', unit: '%' },
			{ label: 'Manual formatting', unit: ' sec' }
		],
		app_cta: 'Get the app',
		app_platforms: 'iOS · Android',
		app_screens_label: 'The V Card app: home screen with profile card and links, and a feed post with comments.',
		app_cv: {
			summary_h: 'Summary',
			summary: 'Founder and CEO building digital products for Bangladeshi businesses.',
			exp_h: 'Experience',
			skills_h: 'Skills',
			from_feed: 'From your feed',
			footer: 'Generated from your V Card profile'
		},
		cmp_title: ['The upgrade.', 'Why paper and basic NFC cards fall short.'],
		cmp_cols: ['Feature', 'Paper cards', 'Other NFC cards', 'V Card'],
		cmp_rows: [
			{ label: 'Initial cost', paper: 'Recurring, every batch', other: 'One-time', vcard: 'One-time' },
			{ label: 'Updating details', paper: 'Throw away and reprint', other: 'Limited, often re-order', vcard: 'Instant, in the app' },
			{ label: 'What you share', paper: 'Text only', other: 'Contact and links', vcard: 'Contact, links, CV, files, feed' },
			{ label: 'Works without NFC', paper: 'n/a', other: 'Varies', vcard: 'QR code on every card' },
			{ label: 'Network news feed', paper: '', other: '', vcard: 'Live updates from your network' },
			{ label: 'One-tap CV (PDF)', paper: '', other: '', vcard: 'Your profile as a PDF' },
			{ label: 'Tap analytics', paper: '', other: 'Basic', vcard: 'Who, when and where' },
			{ label: 'Business and talent portal', paper: '', other: '', vcard: 'Find skilled people' },
			{ label: 'Bangla and English', paper: 'Varies', other: 'Varies', vcard: 'Both, built in' },
			{ label: 'Sustainability', paper: 'Single use, reprinted', other: 'Reusable', vcard: 'Reusable, one card for years' }
		],
		cmp_no: 'Not available',
		cmp_summary: 'Everything in one card.',
		cmp_vs: ['vs Paper', 'vs Other NFC'],
		mat_claim: 'Choose your material.',
		mat_more: 'Premium cards for premium professionals.',
		mat_best: 'Best seller',
		mat_buy: 'Buy now',
		mat_specs: 'See specifications',
		rev_claim: 'Loved by professionals.',
		rev_more: 'Real people, real taps, across Bangladesh.',
		rev_prev: 'Previous reviews',
		rev_next: 'Next reviews',
		rev_stars: 'out of 5 stars',
		rev_card: 'card',
		reviews: [
			{ role: 'Doctor, Sylhet', quote: 'Patients save my chamber number with one tap. No more lost paper cards at the reception.' },
			{ role: 'Sales Manager, Dhaka', quote: 'I changed jobs and updated my card from the app in a minute. Every client saw the new details.' },
			{ role: 'Architect, Chattogram', quote: 'The bamboo card always starts a conversation. My portfolio opens right on their phone.' },
			{ role: 'Founder, Khulna', quote: 'We ordered cards for the whole team. One brand, one dashboard, and we see every tap.' },
			{ role: 'Real estate agent, Dhaka', quote: 'ক্লায়েন্টরা এখন আর আমার নম্বর হারায় না। এক ট্যাপেই সব তথ্য তাদের ফোনে।' },
			{ role: 'Product Lead, Dhaka', quote: 'The one-tap CV is the best part. Recruiters get a clean PDF without me formatting anything.' }
		],
		foot_about: 'Redefining professional networking through hardware innovation and seamless digital experiences.',
		foot_cols: [
			{ title: 'The product', links: ['Shop all cards', 'Custom branding', 'V Card Metal', 'V Card Eco'] },
			{ title: 'Resources', links: ['CV builder tool', 'Networking feed', 'Compatibility check', 'Affiliate program'] },
			{ title: 'Support', links: ['Help center', 'Shipping policy', 'Bulk discounts', 'Contact us'] }
		],
		foot_tagline: 'Designed for the future of work.',
		foot_legal: ['Privacy', 'Terms', 'Cookies'],
		foot_top: 'Back to top',
		fan_label: 'Five V Card NFC cards fanned out in matte black, orange, peach, yellow and brown finishes.'
	},
	bn: {
		skip: 'মূল কনটেন্টে যান',
		home: 'V Card হোম',
		nav_label: 'প্রধান',
		lang_label: 'ভাষা',
		menu_open: 'মেনু খুলুন',
		menu_close: 'মেনু বন্ধ করুন',
		sign_in: 'সাইন ইন',
		order: 'কার্ড অর্ডার করুন',
		demo: 'লাইভ ডেমো দেখুন',
		menus: [
			{
				label: 'পণ্য',
				rows: [
					{ title: 'NFC কার্ড', desc: 'পাঁচটি ফিনিশ, এক ট্যাপে শেয়ার।' },
					{ title: 'কি রিং', desc: 'চাবির রিংয়ে আপনার প্রোফাইল।' },
					{ title: 'কার্ড বিল্ডার', desc: 'কার্ড ডিজাইন করুন, লাইভ দেখুন।' }
				]
			},
			{
				label: 'সমাধান',
				rows: [
					{ title: 'ব্যক্তিগত', desc: 'পুরো প্রোফাইলের জন্য একটি কার্ড।' },
					{ title: 'টিম', desc: 'প্রতিটি কার্ডে একই ব্র্যান্ড।' },
					{ title: 'পেশাজীবী', desc: 'ডাক্তার, এজেন্ট ও সেলস টিমের জন্য।' }
				]
			},
			{
				label: 'রিসোর্স',
				rows: [
					{ title: 'সেটআপ গাইড', desc: 'কয়েক মিনিটে কার্ড চালু করুন।' },
					{ title: 'হেল্প সেন্টার', desc: 'সাধারণ প্রশ্নের উত্তর।' },
					{ title: 'ব্লগ', desc: 'নেটওয়ার্কিং ও প্রোফাইল টিপস।' }
				]
			}
		],
		h1_claim: ['', 'এক ট্যাপেই', ' আপনার পুরো পরিচয়।'],
		h1_more: 'অর্ডার করুন, সেটআপ করুন, শেয়ার করুন।',
		flip_card: 'কার্ড উল্টান',
		flip_hint_touch: 'উল্টাতে ট্যাপ করুন',
		flip_hint_mouse: 'উল্টাতে ক্লিক বা ড্র্যাগ করুন',
		showcase_claim: 'পাঁচটি কার্ড।',
		showcase_more: 'প্রতিটির আলাদা ম্যাটেরিয়াল।',
		order_this: 'এই কার্ড অর্ডার করুন',
		one_time: 'এককালীন',
		shared: ['NFC চিপ', 'QR কোড ব্যাকআপ', 'যেকোনো ফোনে কাজ করে'],
		variants: [
			{
				name: 'ম্যাট ব্ল্যাক',
				material: 'সফট-টাচ ম্যাট PVC',
				desc: 'প্রতিদিনের কার্ড। মসৃণ, শান্ত, টেকসই।',
				specs: [['ম্যাটেরিয়াল', 'সফট-টাচ PVC'], ['ফিনিশ', 'ম্যাট'], ['পুরুত্ব', '০.৭৬ মিমি'], ['প্রিন্ট', 'UV ফুল কালার']]
			},
			{
				name: 'এম্বার',
				material: 'অ্যানোডাইজড মেটাল',
				desc: 'ব্র্যান্ড কমলা রঙের ব্রাশড মেটাল। হাতে ভারী অনুভূতি।',
				specs: [['ম্যাটেরিয়াল', 'স্টেইনলেস স্টিল'], ['ফিনিশ', 'অ্যানোডাইজড কমলা'], ['ওজন', '১৪ গ্রাম'], ['প্রিন্ট', 'লেজার এনগ্রেভড']]
			},
			{
				name: 'পিচ',
				material: 'রিসাইকেলড PVC',
				desc: 'হালকা ও নরম রঙ, রিসাইকেলড প্লাস্টিকে তৈরি।',
				specs: [['ম্যাটেরিয়াল', 'রিসাইকেলড PVC'], ['ফিনিশ', 'স্যাটিন'], ['পুরুত্ব', '০.৭৬ মিমি'], ['প্রিন্ট', 'UV ফুল কালার']]
			},
			{
				name: 'সান',
				material: 'গোল্ড-ফিনিশ মেটাল',
				desc: 'ব্রাশড গোল্ড, প্রতিটি ট্যাপে আলো ধরে।',
				specs: [['ম্যাটেরিয়াল', 'স্টেইনলেস স্টিল'], ['ফিনিশ', 'ব্রাশড গোল্ড'], ['ওজন', '১৪ গ্রাম'], ['প্রিন্ট', 'লেজার এনগ্রেভড']]
			},
			{
				name: 'আম্বার',
				material: 'বাঁশ',
				desc: 'প্রাকৃতিক কাঠের দানা। প্রতিটি কার্ড একটু আলাদা।',
				specs: [['ম্যাটেরিয়াল', 'বাঁশ'], ['ফিনিশ', 'প্রাকৃতিক তেল'], ['পুরুত্ব', '১ মিমি'], ['প্রিন্ট', 'লেজার এনগ্রেভড']]
			}
		],
		nfc_claim: 'এক ট্যাপ।',
		nfc_more: 'এটাই NFC।',
		nfc_body: 'আপনার কার্ডের ছোট চিপ ও অ্যান্টেনা ফোন কাছে আনলেই আপনার প্রোফাইল শেয়ার করে।',
		nfc_facts: [
			{ stat: '৪ সেমি', label: 'ট্যাপ রেঞ্জ' },
			{ stat: '০', label: 'অ্যাপ বা ব্যাটারি লাগে না' },
			{ stat: 'QR', label: 'যেকোনো ফোনের ব্যাকআপ' }
		],
		nfc_art_label: 'V Card-এর লাইন ড্রয়িং, ভেতরের NFC অ্যান্টেনা কয়েল ও চিপ দেখানো।',
		feed_claim: ['আপনার নেটওয়ার্ক, ', 'সবসময় আপডেটেড।'],
		feed_more: 'যাদের সাথে ট্যাপ করেছেন, তাদের নতুন চাকরি, নিয়োগ ও CV পরিবর্তন এক ফিডে।',
		feed_types: [
			{ title: 'নতুন চাকরি', line: 'পরিচিত কেউ নতুন চাকরিতে যোগ দিলে আপনি জানবেন।' },
			{ title: 'নিয়োগ', line: 'কানেকশনরা তাদের প্রতিষ্ঠানের খালি পদ শেয়ার করে।' },
			{ title: 'CV আপডেট', line: 'নতুন দক্ষতা, সার্টিফিকেট ও অভিজ্ঞতা, যোগ হওয়ার সাথে সাথে।' }
		],
		feed_platforms: 'iOS · Android · ওয়েব',
		feed_cta: 'ফিড দেখুন',
		feed_title: 'ফিড',
		feed_posts: [
			{ tag: 'নতুন চাকরি', text: 'স্কয়ার হাসপাতালে সিনিয়র কনসালট্যান্ট হিসেবে যোগ দিয়েছেন', time: '২ঘ' },
			{ tag: 'নিয়োগ', text: 'ঢাকায় সেলস এক্সিকিউটিভ নিয়োগ দিচ্ছেন', time: '৫ঘ' },
			{ tag: 'CV', text: 'CV-তে LEED Accredited Professional যোগ করেছেন', time: '১দি' }
		],
		feed_list_label: 'V Card ফিডের উদাহরণ আপডেট',
		how_claim: 'যেভাবে কাজ করে।',
		how_more: 'একটি কার্ড, যুক্ত হওয়ার পাঁচটি উপায়।',
		how_steps: [
			{ title: 'কার্ড ট্যাপ করুন', line: 'যেকোনো NFC ফোনে V Card ট্যাপ করুন। কোনো অ্যাপ নেই, ঝামেলা নেই, সাথে সাথে কন্টাক্ট।' },
			{ title: 'মোবাইল কানেক্ট', line: 'ফোনে ফোন ছুঁইয়ে কন্টাক্ট বিনিময় করুন, একে অপরের নেটওয়ার্কে যুক্ত হন।' },
			{ title: 'QR স্ক্যান', line: 'NFC নেই? QR কোড স্ক্যান করে প্রোফাইল, দক্ষতা ও অভিজ্ঞতা দেখুন।' },
			{ title: 'প্রোফাইল সেভ', line: 'আপনার প্রোফাইল তাদের ব্রাউজারে খোলে। এক ট্যাপে কন্টাক্ট সেভ।' },
			{ title: 'যেকোনো সময় আপডেট', line: 'নতুন চাকরি বা নম্বর? অ্যাপে আপডেট করুন, কার্ড একই থাকবে।' }
		],
		how_role: 'পদ',
		how_role_old: 'Sales Manager',
		how_role_new: 'Head of Sales',
		biz_claim: ['বিজনেস ইন্টেলিজেন্স, ', 'হাতের মুঠোয়।'],
		biz_more: 'প্রতিটি ট্যাপ একটি ডেটা পয়েন্ট। কে, কখন, কোথা থেকে যুক্ত হচ্ছে দেখুন।',
		biz_tabs: ['আপনার অ্যানালিটিক্স', 'বিজনেস পোর্টাল'],
		biz_nav: ['ওভারভিউ', 'ভিজিটর', 'লিড', 'ট্যালেন্ট'],
		biz_range: 'গত ৩০ দিন',
		biz_live: 'লাইভ',
		biz_sample: 'নমুনা ডেটা',
		biz_kpis: [
			{ label: 'প্রোফাইল ভিউ', sub: 'গত মাসের চেয়ে +১২%' },
			{ label: 'লোকেশন ট্র্যাকিং', sub: '১৪টি শহর' },
			{ label: 'কন্টাক্ট সেভ', sub: 'গত মাসের চেয়ে +৮%' }
		],
		biz_global: 'গ্লোবাল',
		biz_chart: 'প্রোফাইল ভিউ',
		biz_months: ['মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো'],
		biz_map: 'শীর্ষ শহর',
		biz_activity: 'সাম্প্রতিক কার্যক্রম',
		biz_cols: ['নাম', 'কার্যক্রম', 'শহর', 'সময়'],
		biz_actions: ['কন্টাক্ট সেভ করেছেন', 'প্রোফাইল দেখেছেন', 'কার্ড ট্যাপ করেছেন', 'CV ডাউনলোড করেছেন'],
		biz_search: 'সেলস · ঢাকা',
		biz_chips: ['সেলস', 'ঢাকা', '৫+ বছর'],
		biz_matches: '৪৮টি মিল',
		biz_cand_cols: ['নাম', 'পদ', 'অভিজ্ঞতা', 'প্রধান দক্ষতা'],
		biz_years: 'বছর',
		biz_view: 'CV দেখুন',
		biz_cta1: 'ড্যাশবোর্ড দেখুন',
		biz_cta2: 'বিজনেসের জন্য',
		app_title: 'Neos V Card অ্যাপ।',
		app_more: ['আপনার ট্যাপ, ', 'এখন একটি রিজিউমে।'],
		app_body: 'আমাদের ইঞ্জিন আপনার V Card প্রোফাইল থেকে সাম্প্রতিক অভিজ্ঞতা ও মাইলস্টোন নিয়ে রিক্রুটার-রেডি PDF বানায়।',
		app_stats: [
			{ label: 'ATS অপ্টিমাইজড', unit: '%' },
			{ label: 'ম্যানুয়াল ফরম্যাটিং', unit: ' সেকেন্ড' }
		],
		app_cta: 'অ্যাপ নিন',
		app_platforms: 'iOS · Android',
		app_screens_label: 'V Card অ্যাপ: প্রোফাইল কার্ড ও লিংকসহ হোম স্ক্রিন, এবং কমেন্টসহ একটি ফিড পোস্ট।',
		app_cv: {
			summary_h: 'সারসংক্ষেপ',
			summary: 'বাংলাদেশি ব্যবসার জন্য ডিজিটাল প্রোডাক্ট তৈরি করা প্রতিষ্ঠাতা ও সিইও।',
			exp_h: 'অভিজ্ঞতা',
			skills_h: 'দক্ষতা',
			from_feed: 'আপনার ফিড থেকে',
			footer: 'আপনার V Card প্রোফাইল থেকে তৈরি'
		},
		cmp_title: ['আপগ্রেড।', 'কেন কাগজের ও সাধারণ NFC কার্ড যথেষ্ট নয়।'],
		cmp_cols: ['ফিচার', 'কাগজের কার্ড', 'অন্যান্য NFC কার্ড', 'V Card'],
		cmp_rows: [
			{ label: 'প্রাথমিক খরচ', paper: 'প্রতি ব্যাচে বারবার', other: 'এককালীন', vcard: 'এককালীন' },
			{ label: 'তথ্য আপডেট', paper: 'ফেলে দিয়ে আবার ছাপানো', other: 'সীমিত, প্রায়ই নতুন অর্ডার', vcard: 'অ্যাপে সাথে সাথে' },
			{ label: 'যা শেয়ার করবেন', paper: 'শুধু লেখা', other: 'কন্টাক্ট ও লিংক', vcard: 'কন্টাক্ট, লিংক, CV, ফাইল, ফিড' },
			{ label: 'NFC ছাড়া কাজ করে', paper: 'প্রযোজ্য নয়', other: 'ভিন্ন ভিন্ন', vcard: 'প্রতিটি কার্ডে QR কোড' },
			{ label: 'নেটওয়ার্ক নিউজ ফিড', paper: '', other: '', vcard: 'নেটওয়ার্কের লাইভ আপডেট' },
			{ label: 'এক ট্যাপে CV (PDF)', paper: '', other: '', vcard: 'আপনার প্রোফাইল PDF হিসেবে' },
			{ label: 'ট্যাপ অ্যানালিটিক্স', paper: '', other: 'সাধারণ', vcard: 'কে, কখন, কোথা থেকে' },
			{ label: 'বিজনেস ও ট্যালেন্ট পোর্টাল', paper: '', other: '', vcard: 'দক্ষ লোক খুঁজুন' },
			{ label: 'বাংলা ও ইংরেজি', paper: 'ভিন্ন ভিন্ন', other: 'ভিন্ন ভিন্ন', vcard: 'দুটোই, বিল্ট-ইন' },
			{ label: 'টেকসই', paper: 'একবার ব্যবহার, বারবার ছাপা', other: 'পুনঃব্যবহারযোগ্য', vcard: 'পুনঃব্যবহারযোগ্য, বছরের পর বছর একটি কার্ড' }
		],
		cmp_no: 'নেই',
		cmp_summary: 'সবকিছু এক কার্ডে।',
		cmp_vs: ['কাগজের সাথে', 'অন্যান্য NFC-র সাথে'],
		mat_claim: 'আপনার ম্যাটেরিয়াল বেছে নিন।',
		mat_more: 'প্রিমিয়াম পেশাজীবীদের জন্য প্রিমিয়াম কার্ড।',
		mat_best: 'বেস্ট সেলার',
		mat_buy: 'এখনই কিনুন',
		mat_specs: 'স্পেসিফিকেশন দেখুন',
		rev_claim: 'পেশাজীবীদের পছন্দ।',
		rev_more: 'সারা বাংলাদেশে আসল মানুষ, আসল ট্যাপ।',
		rev_prev: 'আগের রিভিউ',
		rev_next: 'পরের রিভিউ',
		rev_stars: '৫-এর মধ্যে স্টার',
		rev_card: 'কার্ড',
		reviews: [
			{ role: 'ডাক্তার, সিলেট', quote: 'রোগীরা এক ট্যাপে আমার চেম্বারের নম্বর সেভ করে। রিসেপশনে আর কাগজের কার্ড হারায় না।' },
			{ role: 'সেলস ম্যানেজার, ঢাকা', quote: 'চাকরি বদলে এক মিনিটে অ্যাপ থেকে কার্ড আপডেট করেছি। সব ক্লায়েন্ট নতুন তথ্য দেখেছে।' },
			{ role: 'আর্কিটেক্ট, চট্টগ্রাম', quote: 'বাঁশের কার্ডটা সবসময় আলাপ শুরু করে দেয়। আমার পোর্টফোলিও সরাসরি তাদের ফোনে খোলে।' },
			{ role: 'প্রতিষ্ঠাতা, খুলনা', quote: 'পুরো টিমের জন্য কার্ড নিয়েছি। এক ব্র্যান্ড, এক ড্যাশবোর্ড, আর প্রতিটি ট্যাপ দেখতে পাই।' },
			{ role: 'রিয়েল এস্টেট এজেন্ট, ঢাকা', quote: 'ক্লায়েন্টরা এখন আর আমার নম্বর হারায় না। এক ট্যাপেই সব তথ্য তাদের ফোনে।' },
			{ role: 'প্রোডাক্ট লিড, ঢাকা', quote: 'এক ট্যাপে CV সবচেয়ে ভালো। আমি কিছু ফরম্যাট না করেই রিক্রুটাররা পরিষ্কার PDF পায়।' }
		],
		foot_about: 'হার্ডওয়্যার উদ্ভাবন ও সহজ ডিজিটাল অভিজ্ঞতায় পেশাদার নেটওয়ার্কিং নতুনভাবে।',
		foot_cols: [
			{ title: 'প্রোডাক্ট', links: ['সব কার্ড দেখুন', 'কাস্টম ব্র্যান্ডিং', 'V Card মেটাল', 'V Card ইকো'] },
			{ title: 'রিসোর্স', links: ['CV বিল্ডার', 'নেটওয়ার্কিং ফিড', 'কম্প্যাটিবিলিটি চেক', 'অ্যাফিলিয়েট প্রোগ্রাম'] },
			{ title: 'সাপোর্ট', links: ['হেল্প সেন্টার', 'শিপিং পলিসি', 'বাল্ক ডিসকাউন্ট', 'যোগাযোগ'] }
		],
		foot_tagline: 'ভবিষ্যতের কাজের জন্য ডিজাইন করা।',
		foot_legal: ['প্রাইভেসি', 'শর্তাবলি', 'কুকিজ'],
		foot_top: 'উপরে যান',
		fan_label: 'ম্যাট কালো, কমলা, পিচ, হলুদ ও বাদামি ফিনিশের পাঁচটি V Card NFC কার্ড।'
	}
} as const;

type Key = keyof (typeof strings)['en'];
const KEY = 'vc-lang';

function load(): Lang {
	try {
		return localStorage.getItem(KEY) === 'bn' ? 'bn' : 'en';
	} catch {
		return 'en';
	}
}

export const i18n = $state({ lang: 'en' as Lang });

export function initLang() {
	setLang(load());
}

export function setLang(lang: Lang) {
	i18n.lang = lang;
	document.documentElement.lang = lang;
	try {
		localStorage.setItem(KEY, lang);
	} catch {
		// storage blocked: choice lasts for this page only
	}
}

export function t<K extends Key>(key: K): (typeof strings)['en'][K] {
	return strings[i18n.lang][key] as (typeof strings)['en'][K];
}
