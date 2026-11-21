import {
	ArrowRight,
	BriefcaseBusiness,
	Handshake,
	MapPin,
	ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { partnerImages } from "../../config/partnerImages";

const values = [
	{
		icon: MapPin,
		title: "Rooted in local discovery",
		description:
			"We bring attention to the places, services, and businesses that make a journey feel connected to its destination.",
	},
	{
		icon: Handshake,
		title: "Partnership over transactions",
		description:
			"Travel works best when travellers can discover local providers and businesses have practical ways to serve them.",
	},
	{
		icon: ShieldCheck,
		title: "Clarity at every step",
		description:
			"We aim to make it easier to find the right service, understand what is available, and manage the next step.",
	},
];

const journeySteps = [
	{
		number: "01",
		title: "Travellers explore",
		description:
			"People discover the services they need, from getting around and finding a place to stay to dining and experiences.",
	},
	{
		number: "02",
		title: "Local businesses connect",
		description:
			"Transport, accommodation, and restaurant partners use dedicated tools to manage their activity on the platform.",
	},
	{
		number: "03",
		title: "The journey comes together",
		description:
			"Bringing services into one ecosystem helps make planning and delivering a trip feel more connected.",
	},
];

export function AboutUs() {
	return (
		<div className="bg-[#fbf4e6]">
			<section
				className="py-20 sm:py-24"
				aria-labelledby="about-story-heading"
			>
				<div className="mx-auto grid w-[min(1280px,calc(100%_-_64px))] items-center gap-12 lg:grid-cols-[.9fr_1.1fr] max-[767px]:w-[min(calc(100%_-_36px),560px)]">
					<div>
						<p className="text-[11px] font-bold tracking-[.2em] text-[#a66c2d]">
							OUR PURPOSE
						</p>
						<h2
							id="about-story-heading"
							className="mt-3 font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(34px,4vw,48px)] leading-[1.05] font-bold text-[#27251f]"
						>
							Travel is more than getting from one place to another.
						</h2>
						<p className="mt-5 text-sm leading-[1.85] text-[#625b52] sm:text-base">
							It is the stay that feels welcoming, the meal that introduces
							something new, and the local expertise that helps a traveller
							feel at home. DigitalSafaris is designed to bring these parts
							of a trip closer together in one travel ecosystem.
						</p>
						<p className="mt-4 text-sm leading-[1.85] text-[#625b52] sm:text-base">
							We also believe local businesses should have a clear way to
							connect with travellers. That is why the platform includes
							dedicated partner experiences for transport, accommodation,
							and restaurants, alongside services for travellers.
						</p>
						<Link
							className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#a55e20] underline underline-offset-4"
							to="/partner/partners"
						>
							See how to partner with us <ArrowRight size={15} />
						</Link>
					</div>

					<div className="relative min-h-[390px] overflow-hidden rounded-[22px] border-[7px] border-[#fffaf0] bg-[#403326] shadow-[0_20px_48px_rgb(36_29_20_/_14%)] sm:min-h-[470px]">
						<img
							className="absolute inset-0 h-full w-full object-cover"
							src={partnerImages.landing.dining}
							alt="A dining experience that adds a local touch to a journey"
							loading="lazy"
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-[#21170f]/85 via-[#21170f]/5 to-transparent" />
						<div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
							<p className="text-[10px] font-bold tracking-[.18em] text-[#f2c16d]">
								ONE CONNECTED ECOSYSTEM
							</p>
							<p className="mt-2 max-w-md font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-2xl leading-tight font-bold sm:text-3xl">
								Bringing local experiences and the people behind them closer.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section
				className="bg-[linear-gradient(145deg,#f3e5cc,#fff8eb)] py-20 sm:py-24"
				aria-labelledby="about-values-heading"
			>
				<div className="mx-auto w-[min(1280px,calc(100%_-_64px))] max-[767px]:w-[min(calc(100%_-_36px),560px)]">
					<div className="mx-auto mb-10 max-w-2xl text-center">
						<p className="text-[11px] font-bold tracking-[.2em] text-[#a66c2d]">
							WHAT GUIDES US
						</p>
						<h2
							id="about-values-heading"
							className="mt-3 font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(32px,4vw,46px)] leading-[1.08] font-bold text-[#27251f]"
						>
							A more connected way to travel
						</h2>
						<p className="mt-3 text-sm leading-relaxed text-[#706d66] sm:text-base">
							Our approach is shaped by the people who make every journey
							possible: travellers and local service providers.
						</p>
					</div>

					<div className="grid gap-5 md:grid-cols-3">
						{values.map(({ icon: Icon, title, description }, index) => (
							<article
								className={`rounded-2xl border border-[#e8d7b9] p-6 shadow-[0_10px_28px_rgb(78_53_23_/_6%)] sm:p-7 ${
									index === 1
										? "bg-[#fffaf0]"
										: "bg-[linear-gradient(145deg,#fffdf8,#f8ecd5)]"
								}`}
								key={title}
							>
								<span className="grid h-12 w-12 place-items-center rounded-xl bg-[#2a2118] text-[#f2c16d]">
									<Icon size={21} aria-hidden="true" />
								</span>
								<h3 className="mt-5 text-lg font-bold text-[#1c2837]">
									{title}
								</h3>
								<p className="mt-2 text-sm leading-[1.75] text-[#706d66]">
									{description}
								</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section
				className="py-20 sm:py-24"
				aria-labelledby="about-journey-heading"
			>
				<div className="mx-auto w-[min(1280px,calc(100%_-_64px))] max-[767px]:w-[min(calc(100%_-_36px),560px)]">
					<div className="mb-9 max-w-2xl">
						<p className="text-[11px] font-bold tracking-[.2em] text-[#a66c2d]">
							HOW IT COMES TOGETHER
						</p>
						<h2
							id="about-journey-heading"
							className="mt-3 font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(32px,4vw,46px)] leading-[1.08] font-bold text-[#27251f]"
						>
							One platform. Different journeys.
						</h2>
					</div>
					<div className="grid gap-4 md:grid-cols-3">
						{journeySteps.map(({ number, title, description }) => (
							<article
								className="rounded-2xl border border-[#e8d7b9] bg-[#fffaf0] p-6 sm:p-7"
								key={number}
							>
								<p className="font-['Cormorant_Garamond',Georgia,serif] text-4xl font-bold text-[#c58a2a]">
									{number}
								</p>
								<h3 className="mt-4 text-base font-bold text-[#1c2837]">
									{title}
								</h3>
								<p className="mt-2 text-sm leading-[1.75] text-[#706d66]">
									{description}
								</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="px-4 pb-20 sm:px-6 sm:pb-24">
				<div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[22px] border border-[#e8d7b9] bg-[linear-gradient(120deg,#30251a,#4b3521)] p-7 text-white shadow-[0_18px_44px_rgb(36_29_20_/_12%)] sm:flex-row sm:items-center sm:p-10">
					<div className="max-w-2xl">
						<p className="text-[10px] font-bold tracking-[.2em] text-[#f2c16d]">
							BE PART OF THE JOURNEY
						</p>
						<h2 className="mt-2 font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-3xl leading-tight font-bold sm:text-4xl">
							Build meaningful travel connections with us.
						</h2>
						<p className="mt-3 text-sm leading-relaxed text-white/75">
							Discover the partner tools, service areas, and next steps for
							your business.
						</p>
					</div>
					<Link
						className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-[#f2a92f] px-5 text-sm font-bold text-[#342316] transition hover:bg-[#ffc273]"
						to="/partner/partners"
					>
						Partner with us <BriefcaseBusiness size={16} />
					</Link>
				</div>
			</section>
		</div>
	);
}
