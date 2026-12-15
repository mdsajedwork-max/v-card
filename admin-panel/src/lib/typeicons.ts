// Post-type icons by name (posttypes.ts keeps names so it runs in Node)
import {
	Door01Icon,
	ChartIncreaseIcon,
	Megaphone01Icon,
	Compass01Icon,
	Flag02Icon,
	BirthdayCakeIcon,
	Certificate01Icon,
	Mortarboard01Icon,
	BookOpen01Icon,
	Medal01Icon,
	Rocket01Icon,
	Store01Icon,
	MoneyBag01Icon,
	HandshakeIcon,
	TaskDone01Icon,
	Calendar03Icon,
	Mic01Icon,
	Ticket01Icon,
	Note01Icon,
	LaptopIcon,
	Backpack01Icon,
	HeartCheckIcon,
	MapsLocation01Icon,
	BubbleChatQuestionIcon,
	ThumbsUpIcon,
	Idea01Icon,
	FavouriteIcon,
	News01Icon,
} from '@hugeicons/core-free-icons';

export const TYPE_ICONS = { Door01Icon, ChartIncreaseIcon, Megaphone01Icon, Compass01Icon, Flag02Icon, BirthdayCakeIcon, Certificate01Icon, Mortarboard01Icon, BookOpen01Icon, Medal01Icon, Rocket01Icon, Store01Icon, MoneyBag01Icon, HandshakeIcon, TaskDone01Icon, Calendar03Icon, Mic01Icon, Ticket01Icon, Note01Icon, LaptopIcon, Backpack01Icon, HeartCheckIcon, MapsLocation01Icon, BubbleChatQuestionIcon, ThumbsUpIcon, Idea01Icon, FavouriteIcon, News01Icon };
export const typeIcon = (name: string) => TYPE_ICONS[name as keyof typeof TYPE_ICONS] ?? News01Icon;
