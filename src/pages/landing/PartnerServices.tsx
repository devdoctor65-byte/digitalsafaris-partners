import {
	ArrowRight,
	BedDouble,
	CarFront,
	Check,
	Utensils,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
	getPartnerRegistrationPath,
	type PartnerCategory,
} from "./siteLinks";

const partnerTypes = [
	{
	category: "accommodation",
		name: "Accommodation",
		examples: ["Hotels", "B&Bs", "Apartments", "Lodges", "Guest houses"],
		description:
			"Share your property with travellers looking for a place to stay.",
		icon: BedDouble,
		number: "01",
	},
	{
		category: "restaurant",
		name: "Restaurants",
		examples: ["Restaurants", "Cafés", "Food businesses", "Delivery kitchens"],
		description:
			"Introduce your food business to people exploring local dining.",
		icon: Utensils,
		number: "02",
	},
	{
		category: "transport",
		name: "Transport",
		examples: ["Taxi", "Ride-hailing", "Shuttles", "Buses", "Car rental"],
		description:
			"Connect your transport service with travellers planning their routes.",
		icon: CarFront,
		number: "03",
	},
] satisfies Array<{
	category: PartnerCategory;
	name: string;
	examples: string[];
	description: string;
	icon: typeof BedDouble;
	number: string;
}>;

export function PartnerServices() {
	return (
		<section
			className="mx-auto w-[min(1280px,calc(100%_-_64px))] py-20 sm:py-24 max-[767px]:w-[min(calc(100%_-_36px),560px)]"
			id="services"
			aria-labelledby="partner-types-heading"
		>
			<div className="mx-auto mb-12 max-w-3xl text-center">
				<p className="mb-2 text-[11px] font-bold tracking-[.2em] text-[#a66c2d]">
					WHO CAN PARTNER
				</p>
				<h2
					id="partner-types-heading"
					className="font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(32px,4vw,46px)] leading-[1.08] font-bold text-[#172333]"
				>
					Find the right place for your business
				</h2>
				<p className="mt-3 text-sm leading-relaxed text-[#706d66] sm:text-base">
					Choose the business category that best matches what you offer.
					Each category has a dedicated partner workspace and a registration
					process tailored to your business.
				</p>
			</div>

			<div className="grid items-stretch gap-5 lg:grid-cols-3">
				{partnerTypes.map(({ category, name, examples, description, icon: Icon, number }) => (
					<article
						className="group relative flex min-h-[370px] flex-col overflow-hidden rounded-2xl border border-[#e8d7b9] bg-[#fffdf8] shadow-[0_12px_30px_rgb(78_53_23_/_7%)] transition duration-200 hover:-translate-y-1 hover:border-[#d9b786] hover:shadow-[0_18px_38px_rgb(78_53_23_/_12%)]"
						key={name}
					>
						<div className="h-1.5 bg-gradient-to-r from-[#c58a2a] via-[#e6bd77] to-transparent" />
						<div className="flex flex-1 flex-col p-6 sm:p-7">
							<div className="flex items-start justify-between">
								<span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#2a2118] text-[#f2c16d] shadow-sm">
									<Icon size={24} strokeWidth={1.8} aria-hidden="true" />
								</span>
								<span className="font-['Cormorant_Garamond',Georgia,serif] text-4xl font-semibold leading-none text-[#c58a2a]/70">
									{number}
								</span>
							</div>
							<h3 className="mt-6 text-xl font-bold tracking-tight text-[#1c2837]">
								{name}
							</h3>
							<p className="mt-2 min-h-[3.5rem] text-sm leading-relaxed text-[#706d66]">
								{description}
							</p>
							<div className="mt-5 border-t border-[#eee2d0] pt-4">
								<p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#a66c2d]">
									Suitable businesses
								</p>
								<ul className="mt-3 flex flex-wrap gap-2">
									{examples.map((example) => (
										<li
											className="inline-flex items-center gap-1.5 rounded-full border border-[#eee2d0] bg-[#fbf6ed] px-2.5 py-1.5 text-[11px] font-medium text-[#625b52]"
											key={example}
										>
											<Check className="h-3 w-3 text-[#a66c2d]" aria-hidden="true" />
											{example}
										</li>
									))}
								</ul>
							</div>
							<Link
								className="mt-auto inline-flex min-h-11 items-center justify-between gap-2 border-t border-[#eee2d0] pt-4 text-sm font-bold text-[#8b531f] transition-colors group-hover:text-[#5f3717]"
								to={getPartnerRegistrationPath(category)}
							>
								Choose {name.toLowerCase()}
								<span className="grid h-8 w-8 place-items-center rounded-full bg-[#f7ead2] transition group-hover:bg-[#efd8b2]">
									<ArrowRight className="h-4 w-4" />
								</span>
							</Link>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}
