import { useState, type FormEvent } from "react";
import {
	ArrowRight,
	BriefcaseBusiness,
	CheckCircle2,
	Download,
	Headphones,
	Mail,
	ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import axios, { getApiErrorMessage } from "../../api/axios";
import { isNonEmpty, isValidEmail, isValidPhoneNumber } from "../../utils/validators";

const initialForm = { name: "", email: "", phone: "", subject: "general", message: "" };
const fieldClass = "my-0 min-h-[47px] w-full rounded-lg border border-[#e5dfd4] bg-white px-[13px] py-[11px] text-[13px] font-normal text-[#302d27] shadow-none placeholder:text-[#a39c91]";

const topics = [
	{
		icon: BriefcaseBusiness,
		title: "Become a partner",
		description: "Ask about joining as a transport, accommodation, or restaurant business.",
	},
	{
		icon: Headphones,
		title: "Partner portal help",
		description: "Tell us which portal or task you need help with.",
	},
	{
		icon: Download,
		title: "App and downloads",
		description: "Get assistance with the Windows app or installation.",
	},
];

export function LandingContact() {
	const [formData, setFormData] = useState(initialForm);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [sent, setSent] = useState(false);

	async function submitContact(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!isNonEmpty(formData.name) || !isNonEmpty(formData.message)) {
			setError("Please provide your name and message.");
			return;
		}
		if (!isValidEmail(formData.email)) {
			setError("Enter a valid email address.");
			return;
		}
		if (formData.phone && !isValidPhoneNumber(formData.phone)) {
			setError("Enter a valid phone number or leave the phone field blank.");
			return;
		}
		setSubmitting(true);
		setError("");
		try {
			await axios.post("/web/contact", {
				...formData,
				name: formData.name.trim(),
				email: formData.email.trim(),
				phone: formData.phone.trim(),
				message: formData.message.trim(),
			});
			setSent(true);
			setFormData(initialForm);
		} catch (requestError) {
			setError(getApiErrorMessage(requestError, "We could not send your message. Please try again."));
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<section
			className="scroll-mt-6 bg-[radial-gradient(ellipse_at_15%_0%,rgb(226_177_99_/.18),transparent_40%),linear-gradient(135deg,#f3e2c1,#fbf2df_48%,#ead5ae)] py-20 max-[767px]:py-[58px]"
			id="contact"
			aria-labelledby="landing-contact-heading"
		>
			<div className="mx-auto w-[min(1280px,calc(100%_-_64px))] max-[767px]:w-[min(calc(100%_-_36px),560px)]">
				<header className="mx-auto mb-10 max-w-3xl text-center">
					<p className="text-[11px] font-bold tracking-[.2em] text-[#a96f2b]">CONTACT DIGITALSAFARIS</p>
					<h2
						id="landing-contact-heading"
						className="mt-2 font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(36px,4vw,52px)] leading-[1.05] font-bold text-[#2b261f]"
					>
						How can we help?
					</h2>
					<p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.75] text-[#766f65] sm:text-base">
						Whether you’re exploring a partnership, need help with your
						partner account, or have a question about the app, send us a
						message and tell us what you need.
					</p>
				</header>

				<div className="grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr]">
					<aside className="rounded-[18px] border border-[#e8d7b9] bg-white/75 p-6 shadow-[0_16px_38px_rgb(43_34_22_/.08)] sm:p-8">
						<h3 className="text-lg font-bold text-[#2b261f]">Choose a topic</h3>
						<p className="mt-2 text-sm leading-relaxed text-[#766f65]">
							A few details help us direct your question to the right team.
						</p>
						<ul className="mt-6 space-y-5">
							{topics.map(({ icon: Icon, title, description }) => (
								<li className="flex items-start gap-3" key={title}>
									<span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f7ead2] text-[#a55e20]">
										<Icon size={18} aria-hidden="true" />
									</span>
									<span>
										<strong className="block text-sm text-[#302d27]">{title}</strong>
										<span className="mt-1 block text-xs leading-relaxed text-[#766f65]">{description}</span>
									</span>
								</li>
							))}
						</ul>

						<div className="mt-7 border-t border-[#e8d7b9] pt-5">
							<h4 className="text-sm font-bold text-[#302d27]">Prefer email?</h4>
							<a
								className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#a55e20] underline underline-offset-4"
								href="mailto:support@digitalsafaris.co.ke"
							>
								<Mail size={15} aria-hidden="true" />
								support@digitalsafaris.co.ke
							</a>
						</div>

						<p className="mt-5 flex items-start gap-2 rounded-xl bg-[#f8f1e5] p-4 text-xs leading-relaxed text-[#766f65]">
							<ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#a55e20]" />
							For your security, don’t include passwords, full card details,
							or verification codes in your message.
						</p>
					</aside>

					<div className="rounded-[18px] border border-[#996f33]/[.16] bg-[linear-gradient(150deg,#fffaf0,#f8ecd5)] p-6 shadow-[0_16px_38px_rgb(43_34_22_/.08)] sm:p-8">
						<h3 className="text-xl font-bold text-[#2b261f]">Send us a message</h3>
						<p className="mt-2 text-sm leading-relaxed text-[#766f65]">
							Share enough detail for us to understand your question. If it’s
							about the partner portal, include your business name and the
							step where you need help.
						</p>

						{sent ? (
							<div className="mt-6 flex items-start gap-3 rounded-xl border border-[#d9e4d4] bg-[#f1f6ee] p-5 text-[#34523a]" role="status">
								<CheckCircle2 className="shrink-0" size={25} />
								<div className="grid gap-1 text-sm">
									<strong>Message received</strong>
									<span className="text-xs">Thank you for contacting DigitalSafaris. Our team will be in touch.</span>
								</div>
								<button className="ml-auto shrink-0 text-xs underline" type="button" onClick={() => setSent(false)}>Send another message</button>
							</div>
						) : (
							<form className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 max-[767px]:gap-x-3" onSubmit={submitContact}>
								<label className="grid content-start gap-2 text-xs font-semibold text-[#454037]">
									Your name
									<input className={fieldClass} autoComplete="name" name="name" placeholder="e.g. Amina Wanjiku" required value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} />
								</label>
								<label className="grid content-start gap-2 text-xs font-semibold text-[#454037]">
									Email address
									<input className={fieldClass} autoComplete="email" name="email" placeholder="you@example.com" required type="email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} />
								</label>
								<label className="grid content-start gap-2 text-xs font-semibold text-[#454037]">
									Phone <span className="font-normal text-[#8d847a]">(optional)</span>
									<input className={fieldClass} autoComplete="tel" name="phone" placeholder="+254" type="tel" value={formData.phone} onChange={(event) => setFormData({ ...formData, phone: event.target.value })} />
								</label>
								<label className="grid content-start gap-2 text-xs font-semibold text-[#454037]">
									What can we help with?
									<select className={fieldClass} name="subject" value={formData.subject} onChange={(event) => setFormData({ ...formData, subject: event.target.value })}>
										<option value="general">General question</option>
										<option value="partnership">Partner application</option>
										<option value="portal">Partner portal support</option>
										<option value="other">Other</option>
									</select>
								</label>
								<label className="col-span-full grid content-start gap-2 text-xs font-semibold text-[#454037]">
									Your message
									<textarea className={`${fieldClass} min-h-[130px] resize-y leading-[1.55]`} name="message" placeholder="Describe your question or the issue you ran into." required value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} />
								</label>
								{error ? <p className="col-span-full text-xs text-red-700" role="alert">{error}</p> : null}
								<div className="col-span-full flex flex-wrap items-center justify-between gap-4 pt-1">
									<p className="max-w-sm text-[11px] leading-relaxed text-[#766f65]">We’ll use your contact details to respond to this enquiry.</p>
									<button className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#d89b3d] px-5 text-sm font-bold text-[#21170e] transition hover:bg-[#e6ad58] disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={submitting}>
										{submitting ? "Sending..." : "Send message"}
										<ArrowRight size={16} aria-hidden="true" />
									</button>
								</div>
							</form>
						)}
					</div>
				</div>

				<div className="mt-10 grid gap-4 md:grid-cols-3">
					<article className="rounded-xl border border-[#e8d7b9] bg-[#fffaf0]/80 p-5">
						<h3 className="text-sm font-bold text-[#302d27]">Looking to join?</h3>
						<p className="mt-2 text-xs leading-relaxed text-[#766f65]">Learn about the partner services and tools available for local businesses.</p>
						<Link className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#a55e20] underline underline-offset-4" to="/partner/partners">Explore partnerships <ArrowRight size={13} /></Link>
					</article>
					<article className="rounded-xl border border-[#e8d7b9] bg-[#fffaf0]/80 p-5">
						<h3 className="text-sm font-bold text-[#302d27]">Need the desktop app?</h3>
						<p className="mt-2 text-xs leading-relaxed text-[#766f65]">See the latest Windows release, system requirements, and installation tips.</p>
						<Link className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#a55e20] underline underline-offset-4" to="/partner/downloads">Visit downloads <ArrowRight size={13} /></Link>
					</article>
					<article className="rounded-xl border border-[#e8d7b9] bg-[#fffaf0]/80 p-5">
						<h3 className="text-sm font-bold text-[#302d27]">Already a partner?</h3>
						<p className="mt-2 text-xs leading-relaxed text-[#766f65]">Open the partner portal for your accommodation, restaurant, or transport account.</p>
						<Link className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#a55e20] underline underline-offset-4" to="/partner">Open partner home <ArrowRight size={13} /></Link>
					</article>
				</div>
			</div>
		</section>
	);
}
