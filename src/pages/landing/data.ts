import type { LucideIcon } from "lucide-react";
import { BedDouble, CarFront, Hotel, Map, Utensils } from "lucide-react";
import { partnerImages } from "../../config/partnerImages";

export interface LandingService {
	name: string;
	label: string;
	description: string;
	action: string;
	image: string;
	icon: LucideIcon;
	to: string;
	external?: boolean;
}

export const landingServices: LandingService[] = [
	{
		name: "Transport",
		label: "GETTING AROUND",
		description: "Reliable and safe transport for your journeys.",
		action: "Explore Transport",
		image: partnerImages.landing.transport,
		icon: CarFront,
		to: "/partner/transport/login",
	},
	{
		name: "Accommodation",
		label: "STAYS",
		description: "Comfortable stays from hotels to unique lodges.",
		action: "Explore Accommodation",
		image: partnerImages.landing.accommodation,
		icon: BedDouble,
		to: "/partner/accommodation/login",
	},
	{
		name: "Restaurants",
		label: "FOOD & DINING",
		description: "Local and international cuisine at top-rated venues.",
		action: "Explore Restaurants",
		image: partnerImages.landing.dining,
		icon: Utensils,
		to: "/partner/restaurant/login",
	},
	{
		name: "Tours & Activities",
		label: "EXPERIENCES",
		description: "Unforgettable adventures and guided tours.",
		action: "Explore Tours",
		image: partnerImages.landing.experience,
		icon: Map,
		to: "/businesses",
		external: true,
	},
	{
		name: "Hotels",
		label: "STAYS & LODGES",
		description: "Premium and budget-friendly hotels across Kenya.",
		action: "Explore Hotels",
		image: partnerImages.landing.accommodation,
		icon: Hotel,
		to: "/partner/accommodation/rooms",
	},
];

export const journeyHighlights = [
	{ title: "Plan with confidence", description: "Find the travel services you need in one place." },
	{ title: "Discover local favourites", description: "Explore places and experiences across Kenya." },
	{ title: "Travel your way", description: "Build a journey around the things you love." },
	{ title: "Support local businesses", description: "Connect with the people behind each experience." },
];

export const partnerBenefits = [
	"An opportunity to be discovered by travellers",
	"Dedicated tools for partner activity",
	"Business and service-area details in one profile",
	"Support during the application process",
];
