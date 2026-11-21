import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BedDouble,
  CarFront,
  CheckCircle2,
  Clock,
  Download,
  HardDrive,
  Monitor,
  Package,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { Link } from "react-router-dom";
import downloadApi from "../../api/downloadApi";
import { formatDate } from "../../utils/formatDate";
import type { PublicDownload } from "../../types";
import { PartnerSiteLayout } from "./PartnerSiteLayout";
import { TravelHero } from "./TravelHero";
import { downloadHeroPoints } from "./travelHeroContent";

const partnerWorkspaces = [
  {
    name: "Accommodation",
    description: "Manage your accommodation partner account.",
    href: "/partner/accommodation/login",
    icon: BedDouble,
  },
  {
    name: "Restaurant",
    description: "Manage your restaurant partner account.",
    href: "/partner/restaurant/login",
    icon: Utensils,
  },
  {
    name: "Transport",
    description: "Manage your transport partner account.",
    href: "/partner/transport/login",
    icon: CarFront,
  },
];

export default function PartnerDownloads() {
  const [items, setItems] = useState<PublicDownload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    downloadApi
      .list()
      .then((res) => {
        if (!cancelled) setItems(res);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load downloads.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const builds = items
    .slice()
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  const latest = builds[0] ?? null;

  return (
    <PartnerSiteLayout>
      <TravelHero
        id="downloads-home"
        eyebrow="TOOLS FOR DIGITALSAFARIS PARTNERS"
        title="Your partner workspace,"
        accent="on Windows."
        description="Download the DigitalSafaris desktop app and find the release details, system requirements, and setup guidance you need to get started."
        points={downloadHeroPoints}
        actions={[
          { label: "View latest release", href: "#downloads" },
          { label: "Open partner portal", href: "/partner", variant: "secondary" },
        ]}
      />
      <div className="bg-[var(--bg)] pb-20 text-[var(--text)]">
        <section className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8" id="downloads">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-strong)] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
              <Monitor className="h-4 w-4" />
              Windows desktop release
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Choose the right build
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-soft)]">
              Review the latest version, architecture, and minimum operating
              system before downloading. Installation tips and partner
              workspaces are available below.
            </p>
          </div>
        </section>

      {error && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="alert"
            className="mx-auto max-w-3xl rounded-2xl border border-[var(--danger)]/30 bg-[var(--danger)]/5 p-4 text-center text-sm text-[var(--danger)]"
          >
            {error}
            <button
              type="button"
              className="ml-3 font-semibold underline underline-offset-2"
              onClick={() => {
                setError(null);
                setLoading(true);
                setRetryCount((count) => count + 1);
              }}
            >
              Try again
            </button>
          </div>
        </section>
      )}

      {loading && (
        <section
          className="flex justify-center py-16"
          role="status"
          aria-label="Loading downloads"
        >
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--gold)] border-t-transparent" />
        </section>
      )}

      {!loading && !error && !latest && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-[var(--shadow-soft)] sm:p-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-strong)] text-[var(--gold)]">
              <Package className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-xl font-bold">The Windows app is coming soon</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              We’re preparing the latest installer. Check back soon or use the
              partner portal in your browser in the meantime.
            </p>
            <Link
              to="/partner"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--gold-soft)]"
            >
              Open partner portal
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {!loading && latest && (
        <>
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
              <article className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
                <div className="bg-gradient-to-br from-[var(--surface-strong)] to-[var(--bg-strong)] p-6 sm:p-9">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--gold)]">
                    <Package className="h-3.5 w-3.5" />
                    Latest release
                  </span>
                  <div className="mt-5 flex items-start gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80 text-[var(--gold)]">
                      <Monitor className="h-7 w-7" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                        {latest.name}
                      </h2>
                      <p className="mt-2 text-sm text-[var(--text-soft)]">
                        Windows desktop installer · v{latest.version} ·{" "}
                        {latest.architecture}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[var(--text-soft)]">
                    <span className="inline-flex items-center gap-1.5">
                      <HardDrive className="h-4 w-4" />
                      {latest.size}
                    </span>
                    {latest.minimumOs && (
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4" />
                        {latest.minimumOs}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      Released {formatDate(latest.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="space-y-6 p-6 sm:p-9">
                  <ul className="grid gap-3 text-sm text-[var(--text-soft)] sm:grid-cols-2">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      <span>Manage bookings, orders, and trips.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      <span>Get the latest partner tools and updates.</span>
                    </li>
                  </ul>
                  <a
                    href={latest.url}
                    download
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--gold-soft)]"
                  >
                    <Download className="h-4 w-4" />
                    Download installer
                  </a>
                  <p className="text-center text-xs text-[var(--text-muted)]">
                    For Windows · {latest.architecture}
                  </p>
                </div>

                {latest.releaseNotes && (
                  <div className="border-t border-[var(--border)] bg-[var(--surface-soft)] p-6 sm:p-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                      Release notes
                    </h3>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text-soft)]">
                      {latest.releaseNotes}
                    </p>
                  </div>
                )}

                {latest.checksum && (
                  <div className="border-t border-[var(--border)] p-6 sm:p-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                      SHA-256 checksum
                    </h3>
                    <p className="mt-3 break-all font-mono text-xs text-[var(--text-soft)]">
                      {latest.checksum}
                    </p>
                  </div>
                )}
              </article>

              <aside className="flex flex-col gap-6">
                <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-strong)] text-[var(--gold)]">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 text-lg font-bold">A smoother way to work</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                    Keep your partner operations close at hand with a dedicated
                    desktop experience.
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-[var(--text-soft)]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      Quick access from your desktop
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      Built for Digital Safaris partners
                    </li>
                  </ul>
                </div>

                <div className="flex-1 rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface-strong)] to-[var(--bg-strong)] p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                    Need a hand?
                  </p>
                  <h2 className="mt-3 text-xl font-extrabold">
                    We’re here to help.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                    Having trouble downloading or installing? Get in touch with
                    our support team.
                  </p>
                  <a
                    href="mailto:support@digitalsafaris.co.ke"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] underline underline-offset-4"
                  >
                    Contact support
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </aside>
            </div>
          </section>

          <section
            className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8"
            aria-labelledby="installation-guide-heading"
          >
            <div className="mb-7 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                Installation guide
              </p>
              <h2
                id="installation-guide-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                Get set up in a few steps
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                Check compatibility before downloading, then follow the
                installer prompts to get started.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--surface-strong)] text-sm font-bold text-[var(--gold)]">
                  01
                </span>
                <h3 className="mt-4 text-base font-bold">Check your PC</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                  This build is for Windows ({latest.architecture}).{" "}
                  {latest.minimumOs
                    ? `Confirm your computer meets the stated minimum: ${latest.minimumOs}.`
                    : "Check the installer prompts for compatibility before continuing."}
                </p>
              </article>

              <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--surface-strong)] text-sm font-bold text-[var(--gold)]">
                  02
                </span>
                <h3 className="mt-4 text-base font-bold">Download and install</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                  Download the latest installer, open it from your browser’s
                  downloads, and follow the on-screen setup instructions.
                </p>
              </article>

              <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--surface-strong)] text-sm font-bold text-[var(--gold)]">
                  03
                </span>
                <h3 className="mt-4 text-base font-bold">Sign in to your account</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                  Launch the app after setup and sign in with your partner
                  account. Need an account?{" "}
                  <Link
                    to="/partner/partners"
                    className="font-semibold text-[var(--gold)] underline underline-offset-2"
                  >
                    Learn about partnering with us
                  </Link>
                  .
                </p>
              </article>
            </div>
          </section>

          <section
            className="mx-auto mt-16 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"
            aria-labelledby="download-help-heading"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                Download help
              </p>
              <h2
                id="download-help-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                Common questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                If you’re unsure about compatibility or the installer, check
                these tips before trying again.
              </p>
              <a
                href="mailto:support@digitalsafaris.co.ke"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] underline underline-offset-4"
              >
                Ask partner support
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-3">
              <details className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-[var(--text)] marker:hidden">
                  How do I know if this installer is right for my computer?
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                  Review the Windows architecture and minimum operating system
                  shown in the release details above. Find your PC’s system type
                  in Windows under Settings → System → About. If it does not
                  match the build requirements, do not continue; contact
                  support for help.
                </p>
              </details>
              <details className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-[var(--text)] marker:hidden">
                  Windows displayed a security warning. What should I do?
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                  Do not bypass a warning if you cannot verify the installer.
                  Confirm it came from this download page and contact support
                  if the warning remains or you are unsure.
                </p>
              </details>
              {latest.checksum && (
                <details className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-[var(--text)] marker:hidden">
                    How can I verify the downloaded file?
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                    Calculate the installer’s SHA-256 hash in PowerShell with{" "}
                    <code className="rounded bg-[var(--surface-strong)] px-1.5 py-0.5 font-mono text-xs">
                      Get-FileHash &quot;path-to-installer&quot; -Algorithm SHA256
                    </code>{" "}
                    and compare it with the published checksum above. Do not
                    install the file if the values differ; contact support.
                  </p>
                </details>
              )}
              <details className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-[var(--text)] marker:hidden">
                  The download or installation did not complete.
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                  Check your browser’s downloads for an incomplete file, verify
                  your available disk space, and try downloading again. If the
                  problem persists, send support your Windows version and the
                  installer version shown above.
                </p>
              </details>
              <details className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-[var(--text)] marker:hidden">
                  What information should I send to support?
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                  Include the app version shown above, your Windows version,
                  what you were trying to do, and the exact error message. A
                  screenshot can also help. Never send your password, payment
                  details, or sign-in verification codes.
                </p>
                <Link
                  to="/partner/contact"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--gold)] underline underline-offset-2"
                >
                  Contact partner support
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </details>
            </div>
          </section>

          {builds.length > 1 && (
            <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                  Previous releases
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  All available builds
                </h2>
              </div>
              <ul className="divide-y divide-[var(--border)] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-soft)]">
                {builds.slice(1).map((item) => (
                  <li
                    key={item._id}
                    className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-7"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-strong)] text-[var(--gold)]">
                        <Package className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[var(--text)]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                          v{item.version} · {item.architecture} · {item.size}
                          {item.minimumOs ? ` · ${item.minimumOs}` : ""}
                        </p>
                      </div>
                    </div>
                    <a
                      href={item.url}
                      download
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-4 py-2 text-xs font-semibold text-[var(--gold)] transition-colors hover:bg-[var(--gold)] hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      <section
        className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-labelledby="partner-workspaces-heading"
      >
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
            Partner portal
          </p>
          <h2
            id="partner-workspaces-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            Choose your partner workspace
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
            You can access your service workspace in a browser while you
            download or install the Windows app. Sign in using the account for
            your business type.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {partnerWorkspaces.map(({ name, description, href, icon: Icon }) => (
            <Link
              className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:border-[var(--gold)]/50 hover:shadow-[var(--shadow)]"
              key={name}
              to={href}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-strong)] text-[var(--gold)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-[var(--text)]">
                  {name}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[var(--text-muted)]">
                  {description}
                </span>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--gold)]">
                  Open workspace
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      </div>
    </PartnerSiteLayout>
  );
}
