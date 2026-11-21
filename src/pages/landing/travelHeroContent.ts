import type { LucideIcon } from "lucide-react";
import {
	BadgeCheck,
	BriefcaseBusiness,
	ChartNoAxesCombined,
	Download,
	Headphones,
	Handshake,
	Mail,
	Monitor,
	Store,
	ShieldCheck,
	Tag,
} from "lucide-react";

export interface HeroPoint {
	icon: LucideIcon;
	title: string;
	description: string;
}

export const travellerPoints: HeroPoint[] = [
	{ icon: BadgeCheck, title: "Trusted Partners", description: "Verified & Reliable" },
	{ icon: ShieldCheck, title: "Secure Bookings", description: "Your safety comes first" },
	{ icon: Headphones, title: "24/7 Support", description: "We’re here to help" },
	{ icon: Tag, title: "Best Prices", description: "Great value, always" },
];

export const partnerHeroPoints: HeroPoint[] = [
	{ icon: Store, title: "Get discovered", description: "Reach travellers" },
	{ icon: BriefcaseBusiness, title: "Partner tools", description: "Manage activity" },
	{ icon: ShieldCheck, title: "Clear process", description: "Reviewed applications" },
	{ icon: Headphones, title: "Team support", description: "Guidance to get started" },
];

export const aboutHeroPoints: HeroPoint[] = [
	{ icon: Handshake, title: "Local businesses", description: "At the heart of travel" },
	{ icon: BriefcaseBusiness, title: "Partner workspaces", description: "Tools for providers" },
	{ icon: ChartNoAxesCombined, title: "Connected services", description: "One travel ecosystem" },
	{ icon: Headphones, title: "People and support", description: "Here to help" },
];

export const downloadHeroPoints: HeroPoint[] = [
	{ icon: Monitor, title: "Windows app", description: "For partner work" },
	{ icon: ShieldCheck, title: "Requirements", description: "Check compatibility" },
	{ icon: Download, title: "Latest release", description: "Version details" },
	{ icon: Headphones, title: "Need help?", description: "Partner support" },
];

export const contactHeroPoints: HeroPoint[] = [
	{ icon: BriefcaseBusiness, title: "Partnerships", description: "Business enquiries" },
	{ icon: Headphones, title: "Partner support", description: "Portal assistance" },
	{ icon: Download, title: "App help", description: "Downloads and setup" },
	{ icon: Mail, title: "Contact us", description: "Send your question" },
];
