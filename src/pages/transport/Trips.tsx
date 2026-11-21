import { useEffect, useState } from "react";
import { MapPin, Search } from "lucide-react";
import tripApi from "../../api/transport/tripApi";
import { getApiErrorMessage } from "../../api/axios";
import type { Trip, Vehicle } from "../../types";
import vehicleApi from "../../api/transport/vehicleApi";
import { ApiFeedback, PageHeader, StatusBadge } from "../../components/layout/Layout";
import { TransportLayout } from "./Dashboard";
import { formatCurrency as amount } from "../../utils/formatCurrency";
import { formatDateTime } from "../../utils/formatDate";
import { formatAddress, formatLabel } from "../../utils/helpers";

function placeLabel(value: { line1?: string; town?: string; county?: string }) {
	return formatAddress(value);
}

export function TripsPage() {
	const [trips, setTrips] = useState<Trip[]>([]);
	const [vehicles, setVehicles] = useState<Vehicle[]>([]);
	const [status, setStatus] = useState("all");
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [busyId, setBusyId] = useState("");
	const [reload, setReload] = useState(0);

	useEffect(() => {
		let cancelled = false;
		async function loadTrips() {
			setLoading(true);
			setError("");
			try {
				const [tripResult, vehicleResult] = await Promise.all([
					tripApi.list({ limit: 100, status: status === "all" ? undefined : status }),
					vehicleApi.list(),
				]);
				if (!cancelled) { setTrips(tripResult.data); setVehicles(vehicleResult); }
			} catch (requestError) {
				if (!cancelled) setError(getApiErrorMessage(requestError, "Could not load transport bookings."));
			} finally { if (!cancelled) setLoading(false); }
		}
		void loadTrips();
		return () => { cancelled = true; };
	}, [status, reload]);

	const filteredTrips = trips.filter((trip) => `${trip.reference} ${trip.customer?.firstName ?? ""} ${trip.customer?.lastName ?? ""} ${placeLabel(trip.pickup)} ${placeLabel(trip.dropoff)}`.toLowerCase().includes(search.toLowerCase()));

	async function updateTrip(trip: Trip, action: "start" | "complete" | "cancel") {
		setBusyId(trip._id);
		setError("");
		try {
			if (action === "start") await tripApi.start(trip._id);
			else if (action === "complete") await tripApi.complete(trip._id);
			else await tripApi.cancel(trip._id, "Cancelled by transport partner");
			setReload((current) => current + 1);
		} catch (requestError) {
			setError(getApiErrorMessage(requestError, "Could not update this trip."));
		} finally { setBusyId(""); }
	}

	return <TransportLayout>
		<div className="w-full [&_.page-header]:mb-4 [&_.page-header_h1]:text-[2rem] [&_.page-header_p]:text-[.84rem] max-[760px]:[&_.page-header_h1]:text-[1.65rem]">
			<PageHeader title="Transport Bookings" subtitle="Review trips and keep customers informed of each service stage." />
			<div className="min-w-0 overflow-hidden rounded-xl border border-[rgba(130,110,92,.14)] bg-[rgba(255,252,247,.92)] shadow-[0_2px_8px_rgba(36,22,13,.025)]">
				<div className="flex items-center justify-between gap-3 border-b border-[var(--border)] p-3 max-[760px]:items-stretch max-[760px]:flex-col">
					<div className="flex min-w-0 flex-wrap items-center gap-2 max-[760px]:flex-col max-[760px]:items-stretch">
						<select className="min-h-10 rounded-lg border border-[#e8dfd2] bg-white px-3 text-sm" aria-label="Filter trips by status" value={status} onChange={(event) => setStatus(event.target.value)}>
							<option value="all">All statuses</option><option value="requested">Requested</option><option value="accepted">Accepted</option><option value="ongoing">Ongoing</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option>
						</select>
						<label className="flex h-10 w-[min(470px,56vw)] items-center rounded-lg border border-[#e9dfd1] bg-[#faf7f1] px-3 max-[760px]:w-full">
							<Search size={16} className="shrink-0 text-[#817568]" /><span className="sr-only">Search bookings</span>
							<input className="h-full w-full border-0 bg-transparent pl-2 text-sm outline-none" aria-label="Search bookings" placeholder="Search customer, route, or reference" value={search} onChange={(event) => setSearch(event.target.value)} />
						</label>
					</div>
					<button className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--text)] hover:bg-[#fffaf1] disabled:opacity-60" type="button" onClick={() => setReload((current) => current + 1)} disabled={loading}>Refresh</button>
				</div>
				<div className="flex items-center justify-between px-4 py-3 text-xs text-[#756d64]">
					<span>{filteredTrips.length} {filteredTrips.length === 1 ? "booking" : "bookings"} shown</span>
					<span>Showing the latest loaded bookings</span>
				</div>
				<ApiFeedback loading={loading} error={error} onRetry={() => setReload((current) => current + 1)} />
				{filteredTrips.length > 0 ? (
					<>
						<div className="hidden w-full overflow-x-auto lg:block">
							<table className="w-full min-w-[850px] border-collapse [&_th]:bg-[rgba(247,241,232,.65)] [&_th]:text-left [&_th]:text-[.69rem] [&_th]:font-semibold [&_th]:text-[#302a24] [&_td]:border-b [&_td]:border-[rgba(130,110,92,.09)] [&_td]:px-2.5 [&_td]:py-3 [&_td]:text-left [&_td]:text-[.69rem] [&_td]:text-[#514940] [&_td]:whitespace-nowrap [&_td_small]:mt-[3px] [&_td_small]:block [&_td_small]:text-[.58rem] [&_td_small]:text-[#91887e] [&_th]:border-b [&_th]:border-[rgba(130,110,92,.09)] [&_th]:px-2.5 [&_th]:py-3 [&_th]:whitespace-nowrap">
								<thead><tr><th>Guest</th><th>Pickup</th><th>Drop-off</th><th>Date &amp; time</th><th>Vehicle</th><th>Status</th><th>Amount</th><th>Actions</th></tr></thead>
								<tbody>{filteredTrips.map((trip) => {
									const vehicle = vehicles.find((item) => item._id === trip.vehicle);
									return <tr key={trip._id}>
										<td>{trip.customer ? `${trip.customer.firstName} ${trip.customer.lastName}` : "Guest"}<small>{trip.reference}</small></td><td>{placeLabel(trip.pickup)}</td><td>{placeLabel(trip.dropoff)}</td><td>{formatDateTime(trip.scheduledAt)}</td><td>{vehicle ? `${vehicle.make} ${vehicle.model}` : "Not assigned"}</td><td><StatusBadge status={formatLabel(trip.status)} /></td><td>{amount(trip.fare, trip.currency)}</td>
										<td><div className="flex gap-1.5">
											{trip.status === "accepted" ? <button type="button" className="rounded-lg bg-[#b87317] px-3 py-2 text-xs font-semibold text-white disabled:opacity-60" disabled={busyId === trip._id} onClick={() => void updateTrip(trip, "start")}>Start</button> : null}
											{trip.status === "ongoing" ? <button type="button" className="rounded-lg bg-[#b87317] px-3 py-2 text-xs font-semibold text-white disabled:opacity-60" disabled={busyId === trip._id} onClick={() => void updateTrip(trip, "complete")}>Complete</button> : null}
											{["requested", "accepted", "ongoing"].includes(trip.status) ? <button type="button" className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold disabled:opacity-60" disabled={busyId === trip._id} onClick={() => void updateTrip(trip, "cancel")}>Cancel</button> : null}
										</div></td>
									</tr>;
								})}</tbody>
							</table>
						</div>
						<div className="grid gap-3 p-3 lg:hidden">
							{filteredTrips.map((trip) => {
								const vehicle = vehicles.find((item) => item._id === trip.vehicle);
								return <article key={trip._id} className="rounded-xl border border-[#e9dfd1] bg-white p-4 shadow-sm">
									<div className="flex flex-wrap items-start justify-between gap-2">
										<div><p className="m-0 text-sm font-semibold text-[#30271f]">{trip.customer ? `${trip.customer.firstName} ${trip.customer.lastName}` : "Guest"}</p><p className="mb-0 mt-1 text-[11px] text-[#817568]">{trip.reference}</p></div>
										<StatusBadge status={formatLabel(trip.status)} />
									</div>
									<div className="my-4 space-y-3 border-y border-[#f0e9df] py-3">
										<div className="flex gap-2"><span className="mt-1 size-2 shrink-0 rounded-full bg-[#6f8c5c]" /><div className="min-w-0"><p className="m-0 text-[10px] font-semibold uppercase tracking-wide text-[#817568]">Pickup</p><p className="mb-0 mt-0.5 break-words text-xs font-medium text-[#493a2b]">{placeLabel(trip.pickup)}</p></div></div>
										<div className="flex gap-2"><MapPin size={14} className="mt-0.5 shrink-0 text-[#bd781f]" /><div className="min-w-0"><p className="m-0 text-[10px] font-semibold uppercase tracking-wide text-[#817568]">Drop-off</p><p className="mb-0 mt-0.5 break-words text-xs font-medium text-[#493a2b]">{placeLabel(trip.dropoff)}</p></div></div>
									</div>
									<div className="grid grid-cols-2 gap-3 text-xs">
										<div><p className="m-0 text-[10px] text-[#817568]">Scheduled</p><p className="mb-0 mt-1 font-medium text-[#493a2b]">{formatDateTime(trip.scheduledAt)}</p></div>
										<div><p className="m-0 text-[10px] text-[#817568]">Vehicle</p><p className="mb-0 mt-1 font-medium text-[#493a2b]">{vehicle ? `${vehicle.make} ${vehicle.model}` : "Not assigned"}</p></div>
										<div><p className="m-0 text-[10px] text-[#817568]">Fare</p><p className="mb-0 mt-1 font-semibold text-[#493a2b]">{amount(trip.fare, trip.currency)}</p></div>
									</div>
									{["accepted", "ongoing", "requested"].includes(trip.status) ? <div className="mt-4 flex gap-2 border-t border-[#f0e9df] pt-3">
										{trip.status === "accepted" ? <button type="button" className="min-h-10 flex-1 rounded-lg bg-[#b87317] px-3 text-xs font-semibold text-white disabled:opacity-60" disabled={busyId === trip._id} onClick={() => void updateTrip(trip, "start")}>Start trip</button> : null}
										{trip.status === "ongoing" ? <button type="button" className="min-h-10 flex-1 rounded-lg bg-[#b87317] px-3 text-xs font-semibold text-white disabled:opacity-60" disabled={busyId === trip._id} onClick={() => void updateTrip(trip, "complete")}>Complete trip</button> : null}
										<button type="button" className="min-h-10 rounded-lg border border-[var(--border)] px-3 text-xs font-semibold disabled:opacity-60" disabled={busyId === trip._id} onClick={() => void updateTrip(trip, "cancel")}>Cancel</button>
									</div> : null}
								</article>;
							})}
						</div>
					</>
				) : !loading ? <div className="p-8 text-center text-sm text-[var(--text-muted)]">No trips match these filters.</div> : null}
			</div>
		</div>
	</TransportLayout>;
}
