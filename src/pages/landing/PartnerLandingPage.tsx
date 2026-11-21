import { LandingContact } from "./LandingContact";
import { PartnerBenefits } from "./PartnerBenefits";
import { PartnerApplicationSteps } from "./PartnerApplicationSteps";
import { PartnerServices } from "./PartnerServices";
import { PartnerSiteLayout } from "./PartnerSiteLayout";
import { getWebsiteUrl } from "./siteLinks";
import { TravelHero } from "./TravelHero";
import { TravelStories } from "./TravelStories";
import { partnerHeroPoints } from "./travelHeroContent";

export default function PartnerLandingPage() {
	const registrationUrl = getWebsiteUrl("/partner-registration");

	return (
		<PartnerSiteLayout>
			<TravelHero
				id="home"
				eyebrow="YOUR BUSINESS. YOUR NEXT JOURNEY."
				title="Make your business"
				accent="part of the journey."
				description="Connect your accommodation, restaurant, or transport business with travellers and manage your partner activity through dedicated tools."
				points={partnerHeroPoints}
				actions={[
					{ label: "See who can partner", href: "#services" },
					{ label: "Start your application", href: registrationUrl, variant: "secondary" },
				]}
			/>
			<PartnerServices />
			<PartnerBenefits />
			<PartnerApplicationSteps registrationUrl={registrationUrl} />
			<TravelStories />
			<LandingContact />
		</PartnerSiteLayout>
	);
}
