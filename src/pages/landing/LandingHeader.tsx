import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { PartnerLogo } from "../../components/brand/PartnerLogo";

export function LandingHeader() {
	const [menuOpen, setMenuOpen] = useState(false);

	const navLinks = [
		{ label: "Home", href: "/partner", end: true },
		{ label: "Partners", href: "/partner/partners" },
		{ label: "Downloads", href: "/partner/downloads" },
		{ label: "About Us", href: "/partner/about" },
		{ label: "Contact", href: "/partner/contact" },
	];

	const renderNavLink = (label: string, href: string, end = false) => (
		<NavLink
			className={({ isActive }) =>
				`inline-flex items-center text-sm font-semibold transition duration-200 ease-[ease] hover:text-[#ffc455] ${
					isActive ? "text-[#ffc455]" : "text-white/95"
				}`
			}
			to={href}
			key={label}
			end={end}
			onClick={() => setMenuOpen(false)}
		>
			{label}
		</NavLink>
	);

	return (
		<header className="absolute inset-x-0 top-0 z-30 h-[86px] bg-[linear-gradient(180deg,rgb(21_23_17_/_60%),transparent)] text-white max-[767px]:h-[72px]">
			<div className="mx-auto flex h-full w-[min(1380px,calc(100%_-_80px))] items-center justify-between gap-8 max-[1023px]:w-[min(calc(100%_-_48px),900px)] max-[767px]:w-[calc(100%_-_32px)] max-[767px]:gap-3">
				<Link className="flex shrink-0 items-center gap-1.5 transition duration-200 ease-[ease]" to="/partner" aria-label="DigitalSafaris home">
					<PartnerLogo variant="landing-header" />
				</Link>

				<nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
					{navLinks.map(({ label, href, end }) =>
						renderNavLink(label, href, end)
					)}
				</nav>

				<div className="hidden shrink-0 items-center lg:flex">
					<Link className="grid h-7 w-7 place-items-center rounded-full text-white/90 transition duration-200 ease-[ease] hover:bg-white/10" to="/partner/partners" aria-label="Explore partner services">
						<Search size={18} />
					</Link>
				</div>

				<button
					className="grid h-9 w-9 place-items-center rounded-md text-white transition duration-200 ease-[ease] hover:bg-white/10 lg:hidden"
					type="button"
					aria-label={menuOpen ? "Close navigation" : "Open navigation"}
					aria-expanded={menuOpen}
					onClick={() => setMenuOpen((open) => !open)}
				>
					{menuOpen ? <X size={20} /> : <Menu size={20} />}
				</button>
			</div>

			{menuOpen ? (
				<nav className="grid gap-1 border-t border-white/15 bg-slate-950/90 px-4 py-3 lg:hidden" aria-label="Mobile navigation">
					{navLinks.map(({ label, href, end }) =>
						renderNavLink(label, href, end)
					)}
				</nav>
			) : null}
		</header>
	);
}