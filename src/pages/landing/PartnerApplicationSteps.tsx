import { ArrowRight, ClipboardList, FileCheck2, MessageCircleMore } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
	{
		number: "01",
		title: "Choose your business type",
		description:
			"Select accommodation, restaurant, or transport so the application can collect the right business details.",
		icon: ClipboardList,
	},
	{
		number: "02",
		title: "Share your details",
		description:
			"Provide your contact information, business name, and the locations where you operate. Some business types ask for additional details.",
		icon: FileCheck2,
	},
	{
		number: "03",
		title: "Our team reviews your application",
		description:
			"After submission, the DigitalSafaris team reviews the information and follows up with you about the next steps.",
		icon: MessageCircleMore,
	},
];

export function PartnerApplicationSteps({
	registrationUrl,
}: {
	registrationUrl: string;
}) {
	return (
		<section
			className="bg-[#fffaf0] py-20 sm:py-24"
			aria-labelledby="partner-application-heading"
		>
			<div className="mx-auto w-[min(1280px,calc(100%_-_64px))] max-[767px]:w-[min(calc(100%_-_36px),560px)]">
				<div className="mx-auto mb-10 max-w-3xl text-center">
					<p className="text-[11px] font-bold tracking-[.2em] text-[#a66c2d]">
						WHAT HAPPENS NEXT
					</p>
					<h2
						id="partner-application-heading"
						className="mt-3 font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(32px,4vw,46px)] leading-[1.08] font-bold text-[#27251f]"
					>
						A clear path to get started
					</h2>
					<p className="mt-3 text-sm leading-relaxed text-[#706d66] sm:text-base">
						Share the basics about your business and our team will take it
						from there.
					</p>
				</div>

				<div className="grid gap-5 md:grid-cols-3">
					{steps.map(({ number, title, description, icon: Icon }) => (
						<article
							className="rounded-2xl border border-[#e8d7b9] bg-[linear-gradient(145deg,#fffdf8,#f8ecd5)] p-6 shadow-[0_10px_28px_rgb(78_53_23_/_6%)] sm:p-7"
							key={number}
						>
							<div className="flex items-center justify-between">
								<span className="font-['Cormorant_Garamond',Georgia,serif] text-4xl font-bold text-[#c58a2a]">
									{number}
								</span>
								<span className="grid h-11 w-11 place-items-center rounded-xl bg-[#2a2118] text-[#f2c16d]">
									<Icon size={20} aria-hidden="true" />
								</span>
							</div>
							<h3 className="mt-5 text-base font-bold text-[#1c2837]">
								{title}
							</h3>
							<p className="mt-2 text-sm leading-[1.75] text-[#706d66]">
								{description}
							</p>
						</article>
					))}
				</div>

				<div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#e8d7b9] bg-[#f6ead6] p-5 sm:flex-row sm:px-7">
					<p className="text-sm leading-relaxed text-[#625b52]">
						Have questions before applying? Our team can help you choose the
						right partner category.
					</p>
					<Link
						className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-[#d9b786] px-4 text-sm font-bold text-[#8b531f] transition hover:bg-[#fffaf0]"
						to="/partner/contact"
					>
						Contact us <ArrowRight size={15} />
					</Link>
				</div>
				<div className="mt-7 text-center">
					<a
						className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#d89b3d] px-6 text-sm font-bold text-[#21170e] transition hover:bg-[#e6ad58]"
						href={registrationUrl}
					>
						Begin partner registration <ArrowRight size={16} />
					</a>
				</div>
			</div>
		</section>
	);
}
