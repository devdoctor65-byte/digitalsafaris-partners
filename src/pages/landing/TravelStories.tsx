import {
	ArrowLeft,
	ArrowRight,
	MapPin,
	Pause,
	Play,
	Quote,
	Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { fetchLandingReviews, type LandingReview } from "../../api/landingApi";
import { partnerImages } from "../../config/partnerImages";

export function TravelStories() {
	const sectionRef = useRef<HTMLElement>(null);
	const [activeReview, setActiveReview] = useState(0);
	const [reviews, setReviews] = useState<LandingReview[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [isVisible, setIsVisible] = useState(false);
	const [isPaused, setIsPaused] = useState(false);
	const [autoPaused, setAutoPaused] = useState(false);
	const [reducedMotion, setReducedMotion] = useState(false);

	useEffect(() => {
		let active = true;
		fetchLandingReviews()
			.then((items) => {
				if (active) setReviews(items);
			})
			.catch(() => {
				if (active) setError("Traveler reviews are temporarily unavailable.");
			})
			.finally(() => {
				if (active) setLoading(false);
			});
		return () => {
			active = false;
		};
	}, []);

	useEffect(() => {
		const section = sectionRef.current;
		if (!section) return;
		if (!("IntersectionObserver" in window)) {
			setIsVisible(true);
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => setIsVisible(entry.isIntersecting),
			{ threshold: 0.25 },
		);
		observer.observe(section);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
		const updatePreference = () => setReducedMotion(preference.matches);
		updatePreference();
		preference.addEventListener("change", updatePreference);
		return () => preference.removeEventListener("change", updatePreference);
	}, []);

	useEffect(() => {
		if (!isVisible || isPaused || autoPaused || reducedMotion || reviews.length < 2) return;
		const interval = window.setInterval(() => {
			setActiveReview((current) => (current + 1) % reviews.length);
		}, 6000);
		return () => window.clearInterval(interval);
	}, [activeReview, autoPaused, isPaused, isVisible, reducedMotion, reviews.length]);

	const shiftReview = (offset: number) => {
		setActiveReview((current) => (current + offset + reviews.length) % reviews.length);
	};

	return (
		<section
			ref={sectionRef}
			className="relative overflow-hidden bg-[#26170e] text-white"
			aria-labelledby="travel-stories-heading"
			onMouseEnter={() => setIsPaused(true)}
			onMouseLeave={() => setIsPaused(false)}
			onFocusCapture={() => setIsPaused(true)}
			onBlurCapture={(event) => {
				const nextTarget = event.relatedTarget;
				if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
					setIsPaused(false);
				}
			}}
		>
			<img
				className="absolute inset-0 h-full w-full object-cover object-[center_56%] opacity-[.82]"
				src={partnerImages.landing.hero}
				alt=""
				loading="lazy"
			/>
			<div
				className="absolute inset-0 bg-[linear-gradient(90deg,rgb(31_22_15_/.72)_0%,rgb(35_25_17_/.62)_52%,rgb(25_20_15_/.72)_100%)]"
				aria-hidden="true"
			/>

			<div className="relative z-10 mx-auto w-[min(1280px,calc(100%_-_64px))] py-20 max-[767px]:w-[min(calc(100%_-_36px),560px)] max-[767px]:py-16">
				<header className="mx-auto mb-10 max-w-2xl text-center">
					<p className="mb-2 text-[11px] font-bold tracking-[.2em] text-[#f0b866]">
						REAL EXPERIENCES. REAL STORIES.
					</p>
					<h2
						id="travel-stories-heading"
						className="font-['Cormorant_Garamond',Georgia,'Times_New_Roman',serif] text-[clamp(32px,3vw,46px)] leading-[1.08] font-bold tracking-[-.02em] text-white"
					>
						Travel stories worth sharing
					</h2>
					<p className="mt-3 text-[15px] leading-relaxed text-white/75">
						Discover what guests remember about the journeys they take with us.
					</p>
				</header>

				{loading ? (
					<p className="py-12 text-center text-sm text-white/80" role="status">
						Loading traveler reviews…
					</p>
				) : null}
				{error ? (
					<p className="py-12 text-center text-sm text-white/80" role="alert">
						{error}
					</p>
				) : null}
				{!loading && !error && reviews.length === 0 ? (
					<p className="py-12 text-center text-sm text-white/80">
						Traveler stories will appear here as reviews are shared.
					</p>
				) : null}

				{reviews.length > 0 ? (
					<div
						className="mx-auto max-w-4xl overflow-hidden rounded-[24px] shadow-[0_28px_90px_rgb(0_0_0_/.3)]"
						role="region"
						aria-label="Traveler testimonials"
						aria-roledescription="carousel"
					>
						<div
							className="flex transition-transform duration-700 ease-[cubic-bezier(.22,.8,.25,1)] motion-reduce:transition-none"
							style={{ transform: `translateX(-${activeReview * 100}%)` }}
						>
							{reviews.map((person, index) => {
								const initials =
									person.name
										.trim()
										.split(/\s+/)
										.map((part) => part[0])
										.join("")
										.slice(0, 2)
										.toUpperCase() || "T";

								return (
									<article
										className="grid min-h-[300px] min-w-full grid-cols-1 overflow-hidden bg-[#fffaf1] text-[#263342] sm:grid-cols-[minmax(210px,.72fr)_minmax(0,1.65fr)]"
										key={person.id}
										aria-label={`Testimonial ${index + 1} of ${reviews.length}`}
										aria-roledescription="slide"
										aria-hidden={index !== activeReview}
									>
										<div className="flex flex-col justify-center border-b border-[#e9dcc7] bg-[linear-gradient(145deg,#fff8eb,#f2e5cf)] p-6 sm:border-r sm:border-b-0 sm:p-8">
											<p className="text-[10px] font-bold tracking-[.18em] text-[#a66c2d]">
												TRAVELLER REVIEW
											</p>
											<div className="mt-5 flex items-center gap-3">
												{person.image ? (
													<img
														className="h-14 w-14 shrink-0 rounded-full border-[3px] border-white object-cover shadow-[0_4px_14px_rgb(69_46_20_/.15)]"
														src={person.image}
														alt=""
														loading="lazy"
													/>
												) : (
													<span
														className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-[3px] border-white bg-[#d9b478] text-sm font-bold text-[#3d2c19] shadow-[0_4px_14px_rgb(69_46_20_/.15)]"
														aria-hidden="true"
													>
														{initials}
													</span>
												)}
												<div className="min-w-0">
													<h3 className="truncate text-base font-bold text-[#1e2b39]">
														{person.name}
													</h3>
													<p className="mt-1 flex items-center gap-1 text-xs text-[#68717a]">
														<MapPin size={13} aria-hidden="true" />
														<span className="truncate">{person.location}</span>
													</p>
												</div>
											</div>

											<div className="mt-6 flex items-center gap-3">
												<div
													className="flex items-center gap-0.5 text-[#b97825]"
													role="img"
													aria-label={`${person.rating} out of 5 stars`}
												>
													{Array.from({ length: 5 }, (_, star) => (
														<Star
															className="block"
															key={star}
															size={16}
															fill={star < person.rating ? "currentColor" : "none"}
															aria-hidden="true"
														/>
													))}
												</div>
												<span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-[#55432d] shadow-sm">
													{person.rating.toFixed(1)} / 5
												</span>
											</div>
										</div>

										<div className="relative flex min-w-0 flex-col justify-center p-7 sm:p-10">
											<div className="mb-5 flex items-center justify-between gap-4">
												<Quote
													className="fill-[#d9b478]/25 text-[#b97825]"
													size={34}
													strokeWidth={1.6}
													aria-hidden="true"
												/>
												<span className="shrink-0 rounded-full border border-[#e8dccb] px-3 py-1 text-[11px] font-semibold tabular-nums text-[#7b7369]">
													{String(index + 1).padStart(2, "0")}{" "}
													<span className="mx-1 text-[#c2b49f]">/</span>{" "}
													{String(reviews.length).padStart(2, "0")}
												</span>
											</div>
											<blockquote className="text-[16px] leading-[1.85] font-medium text-[#354353] sm:text-[18px]">
												“{person.comment}”
											</blockquote>
										</div>
									</article>
								);
							})}
						</div>
					</div>
				) : null}

				{reviews.length > 1 ? (
					<div className="mx-auto mt-7 flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">
						<p className="text-xs text-white/70">
							Story{" "}
							<span className="font-semibold tabular-nums text-white">
								{String(activeReview + 1).padStart(2, "0")}
							</span>{" "}
							of{" "}
							<span className="font-semibold tabular-nums text-white">
								{String(reviews.length).padStart(2, "0")}
							</span>
						</p>
						<div
							className="flex flex-wrap items-center justify-center gap-2"
							role="group"
							aria-label="Testimonial carousel controls"
						>
							<button
								className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/[.08] text-white transition-colors hover:border-white/60 hover:bg-white/[.18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0b866]"
								type="button"
								aria-label="Previous testimonial"
								onClick={() => shiftReview(-1)}
							>
								<ArrowLeft size={18} aria-hidden="true" />
							</button>
							{reviews.map((review, index) => (
								<button
									className={`h-2.5 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0b866] ${
										activeReview === index
											? "w-7 bg-[#f0b866]"
											: "w-2.5 bg-white/45 hover:bg-white/75"
									}`}
									type="button"
									key={review.id}
									aria-label={`Show testimonial from ${review.name}`}
									aria-current={activeReview === index}
									onClick={() => setActiveReview(index)}
								/>
							))}
							<button
								className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/[.08] text-white transition-colors hover:border-white/60 hover:bg-white/[.18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0b866]"
								type="button"
								aria-label="Next testimonial"
								onClick={() => shiftReview(1)}
							>
								<ArrowRight size={18} aria-hidden="true" />
							</button>
							<button
								className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/[.08] text-white transition-colors hover:border-white/60 hover:bg-white/[.18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0b866] disabled:cursor-not-allowed disabled:opacity-60"
								type="button"
								aria-label={
									reducedMotion
										? "Automatic rotation disabled by your motion preference"
										: autoPaused
											? "Resume automatic testimonials"
											: "Pause automatic testimonials"
								}
								aria-pressed={autoPaused}
								disabled={reducedMotion}
								onClick={() => setAutoPaused((paused) => !paused)}
							>
								{autoPaused || reducedMotion ? (
									<Play size={16} aria-hidden="true" />
								) : (
									<Pause size={16} aria-hidden="true" />
								)}
							</button>
						</div>
					</div>
				) : null}
			</div>
		</section>
	);
}
