import {
	ChartNoAxesCombined,
	Headset,
	Store,
	Wallet,
	Workflow,
} from "lucide-react";

const benefits = [
	{
		icon: Store,
		title: "Get discovered",
		description:
			"Present your business alongside travel services customers are already looking for.",
	},
	{
		icon: Workflow,
		title: "Stay on top of operations",
		description:
			"Use a dedicated partner portal to manage the bookings, orders, or trips relevant to your business.",
	},
	{
		icon: Wallet,
		title: "Track your earnings",
		description:
			"Keep payout and transaction information together with your day-to-day partner activity.",
	},
	{
		icon: ChartNoAxesCombined,
		title: "Understand your activity",
		description:
			"Review your business activity and use the information to make more confident decisions.",
	},
	{
		icon: Headset,
		title: "Get partner support",
		description:
			"Reach the DigitalSafaris team when you need help getting started or using the portal.",
	},
];

export function PartnerBenefits() {
	return (
		<section
			className="bg-[linear-gradient(135deg,#fffaf0,#f5e8d0)] py-[86px] max-[767px]:py-16"
			aria-labelledby="partner-benefits-heading"
		>
			<div className="mx-auto w-[min(1280px,calc(100%_-_64px))] max-[767px]:w-[min(calc(100%_-_36px),560px)]">
				<div className="mx-auto mb-9 max-w-2xl text-center">
					<p className="mb-2 text-[11px] font-bold tracking-[.2em] text-[#a66c2d]">
						BUILT AROUND YOUR BUSINESS
					</p>
					<h2
						id="partner-benefits-heading"
						className="font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(30px,3vw,42px)] leading-[1.12] font-bold tracking-[-.02em] text-[#172333] max-[767px]:text-[32px]"
					>
						What you can expect as a partner
					</h2>
					<p className="mt-3 text-[15px] leading-relaxed text-[#706d66]">
						Practical tools and support to help you serve travellers and grow
						your presence on DigitalSafaris.
					</p>
				</div>

				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{benefits.map(({ icon: Icon, title, description }, index) => (
						<article
							className={`rounded-2xl border border-[#e8d7b9] bg-white/80 p-6 shadow-[0_10px_28px_rgb(78_53_23_/_6%)] transition-transform duration-200 hover:-translate-y-1 ${
								index === benefits.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
							}`}
							key={title}
						>
							<span className="grid h-12 w-12 place-items-center rounded-xl bg-[#f7ead2] text-[#a55e20]">
								<Icon size={22} aria-hidden="true" />
							</span>
							<h3 className="mt-5 text-base font-bold text-[#1c2837]">{title}</h3>
							<p className="mt-2 text-sm leading-[1.7] text-[#706d66]">
								{description}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
