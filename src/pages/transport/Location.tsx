import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  Crosshair,
  ExternalLink,
  MapPin,
  Radio,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import locationApi from "../../api/transport/locationApi";
import profileApi from "../../api/transport/profileApi";
import { getApiErrorMessage } from "../../api/axios";
import type { DriverLocation } from "../../types";
import { Switch } from "../../components/ui/Switch";
import {
  ApiFeedback,
  PageHeader,
} from "../../components/layout/Layout";
import { TransportLayout } from "./Dashboard";

function getCurrentPosition() {
  return new Promise<GeolocationPosition>((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Location sharing is not supported by this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      resolve,
      (error) => {
        const message =
          error.code === error.PERMISSION_DENIED
            ? "Location access was denied. Allow location permission before going online."
            : error.code === error.POSITION_UNAVAILABLE
              ? "Your device could not determine a location. Check its location settings and try again."
              : error.code === error.TIMEOUT
                ? "Location lookup timed out. Move to an area with a clearer GPS signal and try again."
                : error.message || "Could not get your current location.";
        reject(new Error(message));
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  });
}

export function AvailabilityPage() {
  const [location, setLocation] = useState<DriverLocation | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusSaving, setStatusSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [syncError, setSyncError] = useState("");
  const refreshInFlight = useRef(false);
  const statusChangeSequence = useRef(0);

  const refreshLocation = useCallback(async (showErrors = true) => {
    if (refreshInFlight.current) return null;
    refreshInFlight.current = true;
    const requestSequence = statusChangeSequence.current;
    if (showErrors) {
      setRefreshing(true);
      setError("");
    }
    try {
      const [locationResult, profileResult] = await Promise.allSettled([
        locationApi.get(),
        profileApi.get(),
      ]);
      if (locationResult.status === "rejected") {
        throw locationResult.reason;
      }
      const updated = locationResult.value;
      if (requestSequence === statusChangeSequence.current) {
        setLocation(updated);
        if (profileResult.status === "fulfilled") {
          setIsOnline(profileResult.value.partner.isOnline);
          setSyncError("");
        } else {
          setIsOnline(updated.isOnline);
          setSyncError(
            getApiErrorMessage(
              profileResult.reason,
              "Could not sync your online status."
            )
          );
        }
      }
      return updated;
    } catch (requestError) {
      const errorMessage = getApiErrorMessage(
        requestError,
        "Could not refresh availability and location."
      );
      if (requestSequence === statusChangeSequence.current) {
        if (showErrors) setError(errorMessage);
        else setSyncError(errorMessage);
      }
      return null;
    } finally {
      refreshInFlight.current = false;
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void refreshLocation();
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refreshLocation(false);
      }
    }, 15000);
    return () => window.clearInterval(interval);
  }, [refreshLocation]);

  async function setOnline(online: boolean) {
    statusChangeSequence.current += 1;
    setSaving(true);
    setStatusSaving(true);
    setError("");
    setMessage("");
    let updatedProfile: { isOnline: boolean; isAvailable: boolean } | null =
      null;
    try {
      if (online) {
        const position = await getCurrentPosition();
        updatedProfile = await profileApi.goOnline();
        const updatedLocation = await locationApi.ping({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          heading: position.coords.heading ?? undefined,
          speed: position.coords.speed ?? undefined,
          accuracy: position.coords.accuracy,
        });
        const availability = await locationApi.setAvailability(
          updatedProfile.isAvailable
        );
        setLocation({
          ...updatedLocation,
          isAvailable: availability.isAvailable,
        });
      } else {
        updatedProfile = await profileApi.goOffline();
        setLocation((current) =>
          current
            ? {
                ...current,
                isOnline: updatedProfile?.isOnline ?? false,
                isAvailable: updatedProfile?.isAvailable ?? false,
              }
            : current
        );
      }
      setIsOnline(updatedProfile.isOnline);
      setMessage(
        online
          ? "You are online and your current location is shared."
          : "You are now offline."
      );
      void refreshLocation(false);
    } catch (requestError) {
      if (updatedProfile) {
        setIsOnline(updatedProfile.isOnline);
        setError(
          online
            ? "Your profile is online, but location or assignment status could not be synced. Check your connection and retry."
            : getApiErrorMessage(
                requestError,
                "Could not update your status."
              )
        );
        void refreshLocation(false);
      } else {
        setError(
          requestError instanceof Error
            ? requestError.message
            : getApiErrorMessage(requestError, "Could not update your status.")
        );
      }
    } finally {
      setSaving(false);
      setStatusSaving(false);
    }
  }

  async function setAvailable(isAvailable: boolean) {
    statusChangeSequence.current += 1;
    setSaving(true);
    setStatusSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await locationApi.setAvailability(isAvailable);
      setLocation((current) =>
        current ? { ...current, isAvailable: result.isAvailable } : current
      );
      setMessage(
        isAvailable
          ? "You are available for new assignments."
          : "You are unavailable for new assignments."
      );
      void refreshLocation(false);
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Could not update assignment availability."
        )
      );
    } finally {
      setSaving(false);
      setStatusSaving(false);
    }
  }

  function shareCurrentLocation() {
    if (!navigator.geolocation) {
      setError("Location sharing is not supported by this browser.");
      return;
    }
    setSaving(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const updated = await locationApi.ping({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            heading: position.coords.heading ?? undefined,
            speed: position.coords.speed ?? undefined,
            accuracy: position.coords.accuracy,
          });
          setLocation(updated);
          setMessage("Your current location was shared successfully.");
        } catch (requestError) {
          setError(
            getApiErrorMessage(requestError, "Could not share your location.")
          );
        } finally {
          setSaving(false);
        }
      },
      (geoError) => {
        const reason =
          geoError.code === geoError.PERMISSION_DENIED
            ? "Location access was denied. Allow location permission in your browser and try again."
            : geoError.code === geoError.POSITION_UNAVAILABLE
              ? "Your device could not determine a location. Check its location settings and try again."
              : geoError.code === geoError.TIMEOUT
                ? "Location lookup timed out. Move to an area with a clearer GPS signal and try again."
                : geoError.message || "Could not get your current location.";
        setError(reason);
        setSaving(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  }

  const latitude = location?.latitude;
  const longitude = location?.longitude;
  const hasCoordinates =
    latitude != null &&
    longitude != null &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude);
  const lastPingTime = location?.lastPingAt
    ? new Date(location.lastPingAt).getTime()
    : null;
  const locationAgeMinutes =
    lastPingTime === null
      ? null
      : Math.max(0, Math.floor((Date.now() - lastPingTime) / 60000));
  const locationIsStale =
    locationAgeMinutes !== null && locationAgeMinutes >= 2;
  const activeAssignment = location?.activeTrip
    ? "trip"
    : location?.activeDelivery
      ? "delivery"
      : null;
  const isAvailable = Boolean(location?.isAvailable);
  const statusLabel =
    loading && !location
      ? "Checking"
      : isOnline && isAvailable
        ? "Accepting"
        : isOnline
          ? "Paused"
          : "Offline";
  const statusTone =
    loading && !location
      ? "bg-stone-100 text-stone-600"
      : isOnline && isAvailable
        ? "bg-emerald-50 text-emerald-700"
        : isOnline
          ? "bg-amber-50 text-amber-800"
          : "bg-stone-100 text-stone-600";
  const mapUrl = hasCoordinates
    ? `https://www.openstreetmap.org/export/embed.html?${new URLSearchParams({
        bbox: `${longitude - 0.015},${latitude - 0.01},${longitude + 0.015},${latitude + 0.01}`,
        layer: "mapnik",
        marker: `${latitude},${longitude}`,
      }).toString()}`
    : "";
  const fullMapUrl = hasCoordinates
    ? `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=15/${latitude}/${longitude}`
    : "";

  return (
    <TransportLayout>
      <div className="w-full [&_.page-header]:mb-4 [&_.page-header_h1]:text-[2rem] [&_.page-header_p]:text-[.84rem] max-[760px]:[&_.page-header_h1]:text-[1.65rem]">
        <PageHeader
          title="Availability & Location"
          subtitle="Control when transport requests can be assigned and share your current location."
          action={
            <button
              type="button"
              onClick={() => void refreshLocation()}
              disabled={refreshing || saving}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[#67451f] hover:bg-[#fffaf1] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                size={14}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh status
            </button>
          }
        />
        <ApiFeedback
          loading={loading}
          error={error}
          onRetry={() => void refreshLocation()}
        />
        {syncError ? (
          <div
            className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900"
            role="status"
          >
            <span>Could not sync the latest status: {syncError}</span>
            <button
              type="button"
              className="font-semibold underline"
              onClick={() => void refreshLocation()}
            >
              Retry
            </button>
          </div>
        ) : null}
        {message ? (
          <div
            className="mb-3 rounded-lg border border-[rgba(95,125,93,.2)] bg-[rgba(95,125,93,.08)] px-3 py-2.5 text-sm text-[#4f704b]"
            role="status"
          >
            {message}
          </div>
        ) : null}
        {activeAssignment ? (
        <div
          className="mb-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-950"
          role="status"
        >
          <Radio className="mt-0.5 size-4 shrink-0 text-emerald-700" />
          <div>
            <p className="m-0 text-sm font-semibold">
              Location sharing is active for this {activeAssignment}.
            </p>
            <p className="mb-0 mt-1 text-xs leading-relaxed text-emerald-800">
              Keep this page or the transport app open and allow browser
              location access so the customer can follow your vehicle.
            </p>
          </div>
        </div>
        ) : null}
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)]">
          <section className="min-w-0 overflow-hidden rounded-xl border border-[rgba(130,110,92,.14)] bg-white shadow-[0_2px_8px_rgba(36,22,13,.04)]">
            <div className="flex items-center gap-3 p-4">
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${isOnline && isAvailable ? "bg-emerald-50 text-emerald-700" : isOnline ? "bg-amber-50 text-amber-700" : "bg-stone-100 text-stone-500"}`}>
                <Activity size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-[var(--text-muted)]">
                  Your work status
                </p>
                <h2 className="m-0 text-base font-semibold text-[#30271f]">
                  Driver status
                </h2>
              </div>
              <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-1.5 text-[11px] font-bold ${statusTone}`}>
                {statusLabel}
              </span>
            </div>
            <div
              className={`mx-4 flex items-center gap-3 rounded-lg border px-3 py-3 ${isOnline && isAvailable ? "border-emerald-200 bg-emerald-50/80" : isOnline ? "border-amber-200 bg-amber-50/80" : "border-stone-200 bg-stone-50"}`}
              role="status"
              aria-live="polite"
            >
              <span className={`size-2.5 shrink-0 rounded-full ${isOnline && isAvailable ? "bg-emerald-600" : isOnline ? "bg-amber-500" : "bg-stone-400"}`} />
              <div className="min-w-0 flex-1">
                <p className="m-0 text-sm font-semibold text-[#30271f]">
                  {statusSaving
                    ? "Updating your status…"
                    : loading && !location
                      ? "Checking your current status…"
                    : isOnline && isAvailable
                      ? "You’re accepting requests"
                      : isOnline
                        ? "New requests are paused"
                        : "You’re offline"}
                </p>
                <p className="mb-0 mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {loading && !location
                    ? "Please wait while we load your availability."
                    : isOnline && isAvailable
                    ? "You can receive trip and delivery assignments."
                    : isOnline
                      ? "You remain online, but won’t receive new assignments."
                      : "Go online when you’re ready to receive assignments."}
                </p>
              </div>
            </div>
            <div className="mt-3 divide-y divide-[var(--border)] px-4">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="m-0 text-sm font-semibold text-[var(--text)]">
                    Go online
                  </p>
                  <p className="mb-0 mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {isOnline
                      ? "Turn off trip and delivery requests."
                      : "Become visible for trip and delivery requests."}
                  </p>
                </div>
                <Switch
                  checked={isOnline}
                  onCheckedChange={(checked) => void setOnline(checked)}
                  label={isOnline ? "Go offline" : "Go online"}
                  disabled={saving || loading || !location}
                />
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="m-0 text-sm font-semibold text-[var(--text)]">
                    Accept new assignments
                  </p>
                  <p className="mb-0 mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {isAvailable
                      ? "Pause new requests while staying online."
                      : "Resume receiving requests while online."}
                  </p>
                </div>
                <Switch
                  checked={isAvailable}
                  onCheckedChange={(checked) => void setAvailable(checked)}
                  label={
                    isAvailable
                      ? "Pause new assignments"
                      : "Accept new assignments"
                  }
                  disabled={saving || loading || !isOnline}
                  className="disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>
            <div className="border-t border-[var(--border)] bg-[#fbf9f6] px-4 py-3">
              <p className="m-0 text-[11px] leading-relaxed text-[var(--text-muted)]">
                {isOnline
                  ? "Your availability is synced automatically. You can pause requests at any time."
                  : "Your status is synced with the transport portal when you change it."}
              </p>
            </div>
          </section>

          <section className="min-w-0 overflow-hidden rounded-xl border border-[rgba(130,110,92,.14)] bg-[rgba(255,252,247,.92)] shadow-[0_2px_8px_rgba(36,22,13,.025)]">
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(130,110,92,.1)] px-4 py-3">
              <div>
                <h2 className="m-0 text-sm font-bold text-[#302a24]">
                  Current location
                </h2>
                <p className="mb-0 mt-1 text-[11px] text-[var(--text-muted)]">
                  {location?.town || "Location not shared"}
                  {locationAgeMinutes !== null
                    ? ` · ${locationAgeMinutes === 0 ? "Updated just now" : `Updated ${locationAgeMinutes}m ago`}`
                    : ""}
                </p>
              </div>
              {fullMapUrl ? (
                <a
                  href={fullMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[#67451f] no-underline hover:bg-[#fffaf1]"
                >
                  Open map <ExternalLink size={13} />
                </a>
              ) : null}
            </div>
            {hasCoordinates ? (
              <div className="relative">
                <iframe
                  title="Map showing your last shared location"
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-[240px] w-full border-0 bg-[#f3ecdf] sm:h-[280px]"
                />
                {locationIsStale ? (
                  <div className="absolute left-3 top-3 rounded-lg border border-amber-200 bg-amber-50/95 px-3 py-2 text-[11px] font-medium text-amber-900 shadow-sm">
                    This location may be out of date.
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="flex h-[220px] flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#faf5ec,#f1e7d6)] px-6 text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-[#9b6529] shadow-sm">
                  <MapPin size={22} />
                </span>
                <strong className="text-sm text-[#493a2b]">
                  Your map will appear here
                </strong>
                <span className="max-w-xs text-xs leading-relaxed text-[#817568]">
                  Share your current location once to preview it on the map.
                  During an active trip, live sharing starts automatically.
                </span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 border-t border-[#eee5d9] px-4 py-3 text-xs">
              <span className="text-[var(--text-muted)]">
                Latitude{" "}
                <strong className="ml-1 text-[var(--text)]">
                  {location?.latitude?.toFixed(5) ?? "—"}
                </strong>
              </span>
              <span className="text-[var(--text-muted)]">
                Longitude{" "}
                <strong className="ml-1 text-[var(--text)]">
                  {location?.longitude?.toFixed(5) ?? "—"}
                </strong>
              </span>
              <span className="col-span-2 text-[var(--text-muted)]">
                Last update{" "}
                <strong className="ml-1 text-[var(--text)]">
                  {location?.lastPingAt
                    ? new Date(location.lastPingAt).toLocaleString()
                    : "Not shared yet"}
                </strong>
              </span>
              {location?.accuracy != null ? (
                <span className="col-span-2 inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Activity size={13} />
                  GPS accuracy{" "}
                  <strong className="text-[var(--text)]">
                    {Math.round(location.accuracy)} m
                  </strong>
                </span>
              ) : null}
              {location?.speed != null && location.speed > 0 ? (
                <span className="col-span-2 inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Activity size={13} />
                  Last reported speed{" "}
                  <strong className="text-[var(--text)]">
                    {(location.speed * 3.6).toFixed(0)} km/h
                  </strong>
                </span>
              ) : null}
            </div>
            <div className="border-t border-[#eee5d9] p-4">
              <button
                type="button"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#b87317] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a66512] disabled:cursor-not-allowed disabled:opacity-60"
                onClick={shareCurrentLocation}
                disabled={saving || loading}
              >
                <Crosshair size={16} />
                {saving
                  ? "Updating..."
                  : hasCoordinates
                    ? "Update my current location"
                    : "Share my current location"}
              </button>
            </div>
          </section>

          <section className="col-span-full min-w-0 rounded-xl border border-[rgba(130,110,92,.14)] bg-[rgba(255,252,247,.92)] p-4 shadow-[0_2px_8px_rgba(36,22,13,.025)]">
            <span className="mb-2 grid size-10 place-items-center rounded-xl bg-[#f5e8d3] text-[#895016]">
              <ShieldCheck size={20} />
            </span>
            <h2 className="m-0 text-base font-semibold text-[#30271f]">
              Location privacy
            </h2>
            <p className="mb-0 mt-1 text-sm leading-relaxed text-[var(--text-soft)]">
              Your last shared point appears on this map. During an active trip,
              the transport app shares GPS updates so your customer can follow
              your vehicle. Browser location permission is required; sharing
              stops when the trip ends or is cancelled.
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Radio size={14} /> Keep this app open and allow location access
              for live trip updates.
            </div>
          </section>
        </div>
      </div>
    </TransportLayout>
  );
}
