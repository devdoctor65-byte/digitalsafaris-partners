export type PartnerCategory = "accommodation" | "restaurant" | "transport";

const partnerRegistrationPaths: Record<PartnerCategory, string> = {
	accommodation: "/partner/accommodation/signup",
	restaurant: "/partner/restaurant/register",
	transport: "/partner/transport/register",
};

export function getPartnerRegistrationPath(category: PartnerCategory) {
	return partnerRegistrationPaths[category];
}

export function getWebsiteUrl(path: string) {
	const configuredWebsiteUrl = import.meta.env.VITE_WEBSITE_URL;
	if (configuredWebsiteUrl) return `${configuredWebsiteUrl.replace(/\/$/, "")}${path}`;
	if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
		return `${window.location.protocol}//${window.location.hostname}:3003${path}`;
	}
	return path;
}
