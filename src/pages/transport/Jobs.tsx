import { useEffect, useState } from "react";
import { Clock3, MapPin, PackageCheck, RefreshCw } from "lucide-react";
import jobApi from "../../api/transport/jobApi";
import { getApiErrorMessage } from "../../api/axios";
import type { DeliveryJob } from "../../types";
import { ApiFeedback, PageHeader, StatusBadge } from "../../components/layout/Layout";
import { TransportLayout } from "./Dashboard";
import { formatCurrency as money } from "../../utils/formatCurrency";
import { formatAddress } from "../../utils/helpers";

type JobRow = Omit<DeliveryJob, "restaurant"> & { restaurant: string | { name: string; town?: string } };

function locationName(value: { line1?: string; town?: string; county?: string }) {
	return formatAddress(value);
}

export function JobsPage() {
	const [tab, setTab] = useState<"available" | "mine">("available");
	const [availableJobs, setAvailableJobs] = useState<DeliveryJob[]>([]);
	const [myJobs, setMyJobs] = useState<JobRow[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [busyId, setBusyId] = useState("");
	const [reload, setReload] = useState(0);

	useEffect(() => {
		let cancelled = false;
		async function loadJobs() {
			setLoading(true);
			setError("");
			try {
				const [available, mine] = await Promise.all([jobApi.available(), jobApi.mine({ limit: 100 })]);
				if (!cancelled) { setAvailableJobs(available); setMyJobs(mine.data as JobRow[]); }
			} catch (requestError) {
				if (!cancelled) setError(getApiErrorMessage(requestError, "Could not load delivery jobs."));
			} finally { if (!cancelled) setLoading(false); }
		}
		void loadJobs();
		return () => { cancelled = true; };
	}, [reload]);

	useEffect(() => {
		if (tab !== "available") return;
		const interval = window.setInterval(() => {
			if (document.visibilityState === "visible") {
				setReload((current) => current + 1);
			}
		}, 45000);
		return () => window.clearInterval(interval);
	}, [tab]);

	async function updateJob(jobId: string, action: "accept" | "pickedUp" | "delivered" | "cancel") {
		setBusyId(jobId);
		setError("");
		try {
			if (action === "accept") await jobApi.accept(jobId);
			else if (action === "pickedUp") await jobApi.pickedUp(jobId);
			else if (action === "delivered") await jobApi.delivered(jobId);
			else await jobApi.cancel(jobId, "Cancelled by transport partner");
			setReload((current) => current + 1);
		} catch (requestError) {
			setError(getApiErrorMessage(requestError, "Could not update delivery job."));
		} finally { setBusyId(""); }
	}

	const rows = tab === "available" ? availableJobs : myJobs;

	return <TransportLayout>
		<div className="w-full [&_.page-header]:mb-4 [&_.page-header_h1]:text-[2rem] [&_.page-header_p]:text-[.84rem] max-[760px]:[&_.page-header_h1]:text-[1.65rem]">
			<PageHeader title="Delivery Jobs" subtitle="Review offers and move each delivery through its next step." />
			<div className="overflow-hidden rounded-xl border border-[rgba(130,110,92,.14)] bg-[rgba(255,252,247,.92)] shadow-[0_2px_8px_rgba(36,22,13,.025)]">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-3">
					<div className="flex rounded-xl bg-[#f3ecdf] p-1" role="tablist" aria-label="Delivery job lists">
						<button type="button" role="tab" aria-selected={tab === "available"} className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${tab === "available" ? "bg-white text-[#80501b] shadow-sm" : "text-[#756d64]"}`} onClick={() => setTab("available")}>Available <span className="ml-1 opacity-70">{availableJobs.length}</span></button>
						<button type="button" role="tab" aria-selected={tab === "mine"} className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${tab === "mine" ? "bg-white text-[#80501b] shadow-sm" : "text-[#756d64]"}`} onClick={() => setTab("mine")}>My jobs <span className="ml-1 opacity-70">{myJobs.length}</span></button>
					</div>
					<div className="flex items-center gap-3">
						{tab === "available" ? <span className="hidden text-[11px] text-[#817568] sm:inline">Refreshes automatically while this page is open</span> : null}
						<button type="button" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--text)] hover:bg-[#fffaf1] disabled:opacity-60" onClick={() => setReload((current) => current + 1)} disabled={loading}><RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh</button>
					</div>
				</div>
				<ApiFeedback loading={loading} error={error} onRetry={() => setReload((current) => current + 1)} />
				{rows.length ? <div className="grid gap-3 p-3 sm:p-4">
					{rows.map((job) => {
						const restaurant = typeof job.restaurant === "string" ? "Restaurant" : job.restaurant.name;
						const actions = tab === "available" ? ["accept"] as const : job.status === "accepted" ? ["pickedUp", "cancel"] as const : job.status === "picked_up" ? ["delivered", "cancel"] as const : [];
						return <article key={job._id} className="rounded-xl border border-[#e9dfd1] bg-white p-4 shadow-[0_3px_12px_rgba(36,22,13,.035)]">
							<div className="flex flex-wrap items-start justify-between gap-3">
								<div><p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-[#8d7e6c]">{job.reference}</p><p className="mb-0 mt-1 text-sm font-semibold text-[#30271f]">Delivery for {restaurant}</p></div>
								<StatusBadge status={job.status.replace(/_/g, " ")} />
							</div>
							<div className="my-4 grid gap-3 rounded-xl bg-[#fbf8f2] p-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center">
								<div className="flex min-w-0 gap-2"><span className="mt-1 size-2 shrink-0 rounded-full bg-[#6f8c5c]" /><div className="min-w-0"><p className="m-0 text-[10px] font-semibold uppercase tracking-wide text-[#817568]">Pickup</p><p className="mb-0 mt-1 break-words text-xs font-medium text-[#493a2b]">{locationName(job.pickup)}</p></div></div>
								<span className="inline-flex items-center gap-1 text-[11px] text-[#817568]"><MapPin size={13} /> {job.distanceKm.toFixed(1)} km</span>
								<div className="flex min-w-0 gap-2"><MapPin size={14} className="mt-0.5 shrink-0 text-[#bd781f]" /><div className="min-w-0"><p className="m-0 text-[10px] font-semibold uppercase tracking-wide text-[#817568]">Drop-off</p><p className="mb-0 mt-1 break-words text-xs font-medium text-[#493a2b]">{locationName(job.dropoff)}</p></div></div>
							</div>
							<div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f0e9df] pt-3">
								<div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#817568]">
									<span className="font-semibold text-[#30271f]">{money(job.partnerEarnings, job.currency)} <span className="font-normal text-[#817568]">earnings</span></span>
									<span className="inline-flex items-center gap-1"><Clock3 size={13} /> Expires {new Date(job.broadcastExpiresAt).toLocaleString()}</span>
								</div>
								<div className="flex flex-wrap gap-2">
									{actions.map((action) => <button key={action} type="button" className={action === "cancel" ? "min-h-10 rounded-lg border border-[var(--border)] bg-white px-3 text-xs font-semibold text-[var(--text)] hover:bg-[#fffaf1] disabled:opacity-60" : "min-h-10 rounded-lg bg-[#b87317] px-4 text-xs font-semibold text-white hover:bg-[#a66512] disabled:opacity-60"} disabled={busyId === job._id} onClick={() => void updateJob(job._id, action)}>{action === "accept" ? "Accept job" : action === "pickedUp" ? "Mark picked up" : action === "delivered" ? <span className="inline-flex items-center gap-1.5"><PackageCheck size={14} /> Mark delivered</span> : "Cancel"}</button>)}
								</div>
							</div>
						</article>;
					})}
				</div> : !loading ? <div className="flex min-h-[180px] flex-col items-center justify-center gap-2 px-4 text-center text-[#756d64]"><PackageCheck size={26} className="text-[#b87317]" /><strong className="text-sm text-[#30271f]">{tab === "available" ? "No delivery jobs available" : "No jobs assigned"}</strong><span className="text-xs">New requests will appear here.</span></div> : null}
			</div>
		</div>
	</TransportLayout>;
}
