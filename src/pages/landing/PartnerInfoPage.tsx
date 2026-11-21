import { LandingContact } from "./LandingContact";
import { AboutUs } from "./AboutUs";
import { PartnerBenefits } from "./PartnerBenefits";
import { PartnerApplicationSteps } from "./PartnerApplicationSteps";
import { PartnerRecruitment } from "./PartnerRecruitment";
import { PartnerServices } from "./PartnerServices";
import { PartnerSiteLayout } from "./PartnerSiteLayout";
import { getWebsiteUrl } from "./siteLinks";
import { TravelHero } from "./TravelHero";
import {
	aboutHeroPoints,
	contactHeroPoints,
	partnerHeroPoints,
} from "./travelHeroContent";

type PartnerInfoPageName = "partners" | "about" | "contact";

export default function PartnerInfoPage({
	page,
}: {
	page: PartnerInfoPageName;
}) {
	const registrationUrl = getWebsiteUrl("/partner-registration");

	return (
		<PartnerSiteLayout>
			{page === "about" ? (
				<>
					<TravelHero
						id="about-home"
						eyebrow="ABOUT DIGITALSAFARIS"
						title="Better journeys begin"
						accent="with connection."
						description="We bring travellers and local businesses closer through connected travel services, dedicated partner tools, and practical support."
						points={aboutHeroPoints}
						actions={[
							{ label: "Explore partnerships", href: "/partner/partners" },
							{ label: "Talk to our team", href: "/partner/contact", variant: "secondary" },
						]}
					/>
					<AboutUs />
				</>
			) : (
				<>
					{page === "partners" && (
						<>
							<TravelHero
								id="partners-home"
								eyebrow="DIGITALSAFARIS FOR BUSINESSES"
								title="Bring your business closer"
								accent="to every journey."
								description="Connect your accommodation, restaurant, or transport business with a travel platform built to bring local services together."
								points={partnerHeroPoints}
								actions={[
									{ label: "Start your application", href: registrationUrl },
									{ label: "Talk to our team", href: "/partner/contact", variant: "secondary" },
								]}
							/>
							<PartnerServices />
							<PartnerBenefits />
							<PartnerApplicationSteps registrationUrl={registrationUrl} />
							<PartnerRecruitment registrationUrl={registrationUrl} />
						</>
					)}
					{page === "contact" && (
						<>
							<TravelHero
								id="contact-home"
								eyebrow="WE’RE HERE TO HELP"
								title="Let’s talk about"
								accent="what you need."
								description="Questions about joining, using your partner account, or getting the desktop app set up? Tell us what you need and we’ll point you in the right direction."
								points={contactHeroPoints}
								actions={[
									{ label: "Send us a message", href: "#contact" },
									{ label: "Explore partnerships", href: "/partner/partners", variant: "secondary" },
								]}
							/>
							<LandingContact />
						</>
					)}
				</>
			)}
		</PartnerSiteLayout>
	);
}
