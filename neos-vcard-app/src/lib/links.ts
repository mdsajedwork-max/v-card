// Profile link kinds: each has a label, an icon, search aliases, and (for social services) the URL a
// typed handle becomes. Generic kinds (Website, Blog, Portfolio, Shop, Booking, Other) are translated
// by the UI; anything not listed is Other with the user's own label. Plain module so
// scripts/check-links.ts can test the URL rules in Node.
import {
	AppStoreIcon,
	Behance01Icon,
	BlueskyIcon,
	Briefcase01Icon,
	Calendar03Icon,
	CodepenIcon,
	DeviantartIcon,
	DiscordIcon,
	DribbbleIcon,
	Facebook01Icon,
	FigmaIcon,
	FiverrIcon,
	FlickrIcon,
	Github01Icon,
	GitlabIcon,
	Globe02Icon,
	GoogleDriveIcon,
	GoogleMapsIcon,
	ImoIcon,
	InstagramIcon,
	KoFiIcon,
	Link01Icon,
	Linkedin01Icon,
	MastodonIcon,
	MediumIcon,
	MessengerIcon,
	NewTwitterIcon,
	Notion01Icon,
	PaypalIcon,
	PinterestIcon,
	PlayStoreIcon,
	QuoraIcon,
	RedditIcon,
	RssIcon,
	SkypeIcon,
	SlackIcon,
	SnapchatIcon,
	SoundcloudIcon,
	SpotifyIcon,
	Store01Icon,
	TelegramIcon,
	ThreadsIcon,
	TiktokIcon,
	TumblrIcon,
	TwitchIcon,
	UnsplashIcon,
	UpworkIcon,
	ViberIcon,
	VimeoIcon,
	VkIcon,
	WechatIcon,
	WordpressIcon,
	XingIcon,
	YoutubeIcon
} from '@hugeicons/core-free-icons';

type Kind = { label: string; icon: typeof Globe02Icon; base?: string; alias?: string };

// label: brand names stay as they are. base: where a handle goes, without the scheme (a handle "rafiq"
// for Instagram becomes instagram.com/rafiq). alias: extra words the search matches (old names, short
// forms, what it is for). Order is the picker's order before typing: by reach in Bangladesh, Other last.
const ALL = {
	website: { label: 'Website', icon: Globe02Icon, alias: 'site web homepage' },
	facebook: { label: 'Facebook', icon: Facebook01Icon, base: 'facebook.com/', alias: 'fb meta page' },
	instagram: { label: 'Instagram', icon: InstagramIcon, base: 'instagram.com/', alias: 'ig insta' },
	linkedin: { label: 'LinkedIn', icon: Linkedin01Icon, base: 'linkedin.com/in/' },
	youtube: { label: 'YouTube', icon: YoutubeIcon, base: 'youtube.com/@', alias: 'yt video' },
	tiktok: { label: 'TikTok', icon: TiktokIcon, base: 'tiktok.com/@' },
	x: { label: 'X', icon: NewTwitterIcon, base: 'x.com/', alias: 'twitter' },
	messenger: { label: 'Messenger', icon: MessengerIcon, base: 'm.me/', alias: 'fb chat' },
	telegram: { label: 'Telegram', icon: TelegramIcon, base: 't.me/', alias: 'chat' },
	imo: { label: 'imo', icon: ImoIcon, alias: 'chat call' },
	viber: { label: 'Viber', icon: ViberIcon, alias: 'chat call' },
	threads: { label: 'Threads', icon: ThreadsIcon, base: 'threads.net/@' },
	snapchat: { label: 'Snapchat', icon: SnapchatIcon, base: 'snapchat.com/add/', alias: 'snap' },
	pinterest: { label: 'Pinterest', icon: PinterestIcon, base: 'pinterest.com/' },
	reddit: { label: 'Reddit', icon: RedditIcon, base: 'reddit.com/user/' },
	discord: { label: 'Discord', icon: DiscordIcon, alias: 'server community' },
	blog: { label: 'Blog', icon: RssIcon, alias: 'rss newsletter articles' },
	portfolio: { label: 'Portfolio', icon: Briefcase01Icon, alias: 'work cv resume' },
	shop: { label: 'Shop', icon: Store01Icon, alias: 'store products' },
	booking: { label: 'Booking', icon: Calendar03Icon, alias: 'appointment calendar schedule calendly' },
	maps: { label: 'Google Maps', icon: GoogleMapsIcon, alias: 'location directions business' },
	github: { label: 'GitHub', icon: Github01Icon, base: 'github.com/', alias: 'code git' },
	gitlab: { label: 'GitLab', icon: GitlabIcon, base: 'gitlab.com/', alias: 'code git' },
	codepen: { label: 'CodePen', icon: CodepenIcon, base: 'codepen.io/', alias: 'code' },
	behance: { label: 'Behance', icon: Behance01Icon, base: 'behance.net/', alias: 'design' },
	dribbble: { label: 'Dribbble', icon: DribbbleIcon, base: 'dribbble.com/', alias: 'design' },
	figma: { label: 'Figma', icon: FigmaIcon, base: 'figma.com/@', alias: 'design' },
	deviantart: { label: 'DeviantArt', icon: DeviantartIcon, base: 'deviantart.com/', alias: 'art' },
	unsplash: { label: 'Unsplash', icon: UnsplashIcon, base: 'unsplash.com/@', alias: 'photo' },
	flickr: { label: 'Flickr', icon: FlickrIcon, base: 'flickr.com/people/', alias: 'photo' },
	medium: { label: 'Medium', icon: MediumIcon, base: 'medium.com/@', alias: 'blog writing' },
	wordpress: { label: 'WordPress', icon: WordpressIcon, alias: 'blog' },
	tumblr: { label: 'Tumblr', icon: TumblrIcon, alias: 'blog' },
	notion: { label: 'Notion', icon: Notion01Icon, alias: 'page docs' },
	drive: { label: 'Google Drive', icon: GoogleDriveIcon, alias: 'files folder docs' },
	quora: { label: 'Quora', icon: QuoraIcon, base: 'quora.com/profile/' },
	twitch: { label: 'Twitch', icon: TwitchIcon, base: 'twitch.tv/', alias: 'stream live' },
	vimeo: { label: 'Vimeo', icon: VimeoIcon, base: 'vimeo.com/', alias: 'video' },
	spotify: { label: 'Spotify', icon: SpotifyIcon, alias: 'music podcast' },
	soundcloud: { label: 'SoundCloud', icon: SoundcloudIcon, base: 'soundcloud.com/', alias: 'music' },
	bluesky: { label: 'Bluesky', icon: BlueskyIcon, base: 'bsky.app/profile/' },
	mastodon: { label: 'Mastodon', icon: MastodonIcon, alias: 'fediverse' },
	vk: { label: 'VK', icon: VkIcon, base: 'vk.com/', alias: 'vkontakte' },
	wechat: { label: 'WeChat', icon: WechatIcon, alias: 'weixin chat' },
	skype: { label: 'Skype', icon: SkypeIcon, alias: 'call' },
	slack: { label: 'Slack', icon: SlackIcon, alias: 'workspace chat' },
	xing: { label: 'Xing', icon: XingIcon, base: 'xing.com/profile/' },
	upwork: { label: 'Upwork', icon: UpworkIcon, alias: 'freelance hire' },
	fiverr: { label: 'Fiverr', icon: FiverrIcon, base: 'fiverr.com/', alias: 'freelance hire gig' },
	kofi: { label: 'Ko-fi', icon: KoFiIcon, base: 'ko-fi.com/', alias: 'tip support donate' },
	paypal: { label: 'PayPal', icon: PaypalIcon, base: 'paypal.me/', alias: 'pay payment' },
	appstore: { label: 'App Store', icon: AppStoreIcon, alias: 'ios iphone app' },
	playstore: { label: 'Google Play', icon: PlayStoreIcon, alias: 'android app play store' },
	other: { label: 'Other', icon: Link01Icon, alias: 'link custom' }
} satisfies Record<string, Kind>;

export type LinkKind = keyof typeof ALL;
export const KINDS: Record<LinkKind, Kind> = ALL;

export const LINK_KINDS = Object.keys(KINDS) as LinkKind[];

// What the user typed -> a full URL. A full URL stays as it is. For a social kind, anything that is
// not on that service's domain and has no slash is a handle (a leading @ is dropped). Anything else
// is an address that gets https:// in front.
export function href(kind: LinkKind, value: string) {
	const v = value.trim();
	if (!v) return '';
	if (/^https?:\/\//i.test(v)) return v;
	const base = KINDS[kind].base;
	if (base) {
		const domain = base.split('/')[0];
		if (!v.toLowerCase().includes(domain) && !v.includes('/')) return `https://${base}${v.replace(/^@/, '')}`;
	}
	return `https://${v}`;
}

// For display: no scheme, no www., no trailing slash
export const short = (url: string) => url.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
