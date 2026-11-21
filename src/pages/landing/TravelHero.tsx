import { partnerImages } from "../../config/partnerImages";
import { travellerPoints, type HeroPoint } from "./travelHeroContent";
import { Link } from "react-router-dom";

interface HeroAction {
	label: string;
	href: string;
	variant?: "primary" | "secondary";
}

interface TravelHeroProps {
	id?: string;
	eyebrow?: string;
	title?: string;
	accent?: string;
	description?: string;
	points?: HeroPoint[];
	actions?: HeroAction[];
}

export function TravelHero({
	id = "home",
	eyebrow = "DIGITALSAFARIS",
	title = "Travel moves forward",
	accent = "when we connect.",
	description = "A connected travel ecosystem bringing travellers and local businesses closer through services, tools, and support.",
	points = travellerPoints,
	actions = [
		{ label: "Explore partner services", href: "/partner/partners" },
		{ label: "Talk to our team", href: "/partner/contact", variant: "secondary" },
	],
}: TravelHeroProps) {
	return (
		<section
			className="relative flex min-h-[680px] items-center overflow-hidden bg-[#4c3823] bg-cover bg-[center_49%] text-white max-[1023px]:min-h-[650px] max-[767px]:min-h-[640px] max-[767px]:bg-[61%_center]"
			id={id}
			style={{
				backgroundImage: `linear-gradient(90deg, rgb(23 23 18 / 78%), rgb(28 25 17 / 40%) 75%), linear-gradient(180deg, rgb(16 20 17 / 28%), transparent 46%, rgb(30 20 13 / 48%)), url('${partnerImages.landing.hero}')`,
			}}
		>
			<div className="relative z-[1] mx-auto w-[min(1280px,calc(100%_-_64px))] py-32 max-[767px]:w-[min(calc(100%_-_36px),560px)] max-[767px]:py-28">
				<p className="mb-5 text-[11px] font-bold tracking-[.22em] text-[#f2c16d] sm:text-xs">{eyebrow}</p>
				<h1 className="max-w-[800px] font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(46px,5.6vw,72px)] leading-[.98] font-bold tracking-[-.035em] max-[767px]:text-[clamp(42px,11vw,60px)]">
					{title}<br /><span className="text-[#f7ad3e]">{accent}</span>
				</h1>
				<p className="mt-6 max-w-[650px] text-base leading-[1.75] text-white/90 sm:text-lg">
					{description}
				</p>

				<div className="mt-7 flex flex-wrap gap-3">
					{actions.map(({ label, href, variant = "primary" }) => {
						const className = variant === "primary"
							? "inline-flex min-h-12 items-center justify-center rounded-lg bg-[#f2a92f] px-5 text-sm font-bold text-[#342316] transition hover:bg-[#ffc273]"
							: "inline-flex min-h-12 items-center justify-center rounded-lg border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20";
						return href.startsWith("/") ? (
							<Link className={className} to={href} key={label}>
								{label}
							</Link>
						) : (
							<a className={className} href={href} key={label}>
								{label}
							</a>
						);
					})}
				</div>

				<div className="mt-9 grid max-w-[900px] grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
					{points.map(({ icon: Icon, title: pointTitle, description: pointDescription }) => (
						<div className="flex items-center gap-3" key={pointTitle}>
							<Icon className="h-10 w-10 shrink-0 rounded-full bg-[#f2aa3c] p-2.5 text-[#382719]" />
							<span className="leading-tight"><strong className="block text-xs sm:text-sm">{pointTitle}</strong><small className="mt-1 block text-[11px] text-white/80">{pointDescription}</small></span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
