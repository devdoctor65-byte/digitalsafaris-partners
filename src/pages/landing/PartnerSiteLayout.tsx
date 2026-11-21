import type { ReactNode } from "react";
import { LandingFooter } from "./LandingFooter";
import { LandingHeader } from "./LandingHeader";
import { getWebsiteUrl } from "./siteLinks";

interface PartnerSiteLayoutProps {
	children: ReactNode;
}

export function PartnerSiteLayout({ children }: PartnerSiteLayoutProps) {
	const websiteUrl = getWebsiteUrl;
	const registrationUrl = websiteUrl("/partner-registration");

	return (
		<main className="min-h-screen overflow-hidden bg-[linear-gradient(180deg,#fbf4e6_0%,#f5e8d0_42%,#fbf3e4_74%,#f2e4ca_100%)] font-['DM_Sans','Segoe_UI',sans-serif] text-[15px] leading-[1.5] text-[#24231f] [&_button]:cursor-pointer [&_a:focus-visible]:outline-[3px] [&_a:focus-visible]:outline-[#efbb62] [&_a:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline-[3px] [&_button:focus-visible]:outline-[#efbb62] [&_button:focus-visible]:outline-offset-[3px] [&_input:focus-visible]:outline-[3px] [&_input:focus-visible]:outline-[#efbb62] [&_input:focus-visible]:outline-offset-[3px] [&_select:focus-visible]:outline-[3px] [&_select:focus-visible]:outline-[#efbb62] [&_select:focus-visible]:outline-offset-[3px] [&_textarea:focus-visible]:outline-[3px] [&_textarea:focus-visible]:outline-[#efbb62] [&_textarea:focus-visible]:outline-offset-[3px] motion-reduce:scroll-auto motion-reduce:[&_*]:[transition-duration:.01ms] motion-reduce:[&_*]:[animation-duration:.01ms]">
			<LandingHeader />
			{children}
			<LandingFooter registrationUrl={registrationUrl} websiteUrl={websiteUrl} />
		</main>
	);
}
