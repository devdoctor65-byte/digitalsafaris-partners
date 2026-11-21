import { ArrowRight } from "lucide-react";
import { partnerBenefits } from "./data";

interface PartnerRecruitmentProps {
	registrationUrl: string;
}

export function PartnerRecruitment({ registrationUrl }: PartnerRecruitmentProps) {
	return (
		<section className="bg-[#fbf4e6] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="partner-banner-title">
			<div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl border border-[#e8d7b9] bg-[linear-gradient(135deg,#fffaf0,#f3e5cc)] p-7 shadow-[0_12px_32px_rgb(78_53_23_/_7%)] sm:p-10 lg:flex-row lg:items-center lg:p-12">
				<div className="max-w-3xl">
					<p className="mb-3 text-[11px] font-bold tracking-[.2em] text-[#a66c2d]">BUILT FOR LOCAL BUSINESSES</p>
					<h2 id="partner-banner-title" className="font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(36px,4.5vw,56px)] leading-[1] font-bold text-[#27251f]">Grow your business<br className="hidden sm:block" /> with DigitalSafaris</h2>
					<p className="mt-4 max-w-[650px] text-sm leading-[1.75] text-[#706d66] sm:text-base">Tell us about your transport, accommodation, or restaurant business. Our team will review your application and contact you about the next steps.</p>
					<ul className="mt-5 grid gap-x-6 gap-y-3 text-xs text-[#625b52] sm:grid-cols-2 sm:text-[13px]">
						{partnerBenefits.map((benefit) => <li className="flex items-start gap-2" key={benefit}><span className="text-base leading-none text-[#a66c2d]" aria-hidden="true">✓</span>{benefit}</li>)}
					</ul>
				</div>
				<a className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-[#d89b3d] px-5 text-sm font-bold text-[#21170e] transition hover:bg-[#e6ad58]" href={registrationUrl}>
					Partner with us <ArrowRight size={17} />
				</a>
			</div>
		</section>
	);
}
