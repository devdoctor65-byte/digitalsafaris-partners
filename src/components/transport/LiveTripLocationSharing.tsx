import { useEffect, useRef, useState } from "react";
import { Radio, RefreshCw, ShieldCheck } from "lucide-react";
import locationApi from "../../api/transport/locationApi";
import { getApiErrorMessage } from "../../api/axios";
import { useSocketInstance } from "../../context/socketContext";

type Coordinates = {
  latitude: number;
  longitude: number;
  heading?: number;
  speed?: number;
  accuracy?: number;
};

function distanceMeters(first: Coordinates, second: Coordinates): number {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDelta = radians(second.latitude - first.latitude);
  const longitudeDelta = radians(second.longitude - first.longitude);
  const value =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(radians(first.latitude)) *
      Math.cos(radians(second.latitude)) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(Math.min(1, value)));
}

export default function LiveTripLocationSharing() {
  const socket = useSocketInstance("transport");
  const [activeTrip, setActiveTrip] = useState<string | null>(null);
  const [sharingError, setSharingError] = useState<string | null>(null);
  const [lastPingAt, setLastPingAt] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  const activeTripRef = useRef<string | null>(null);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const location = await locationApi.get();
        if (!active) return;
        const tripId = location.activeTrip ?? null;
        activeTripRef.current = tripId;
        setActiveTrip(tripId);
      } catch (error) {
        if (active && activeTripRef.current) {
          setSharingError(
            getApiErrorMessage(
              error,
              "Could not check whether a trip needs live location."
            )
          );
        }
      }
    };

    void refresh();
    const interval = window.setInterval(() => void refresh(), 15000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!activeTrip || !socket) return;
    const stopSharingForTrip = (payload: unknown) => {
      if (
        typeof payload !== "object" ||
        payload === null ||
        !("tripId" in payload) ||
        payload.tripId !== activeTrip
      ) {
        return;
      }
      activeTripRef.current = null;
      setActiveTrip(null);
      setSharingError(null);
      setLastPingAt(null);
    };
    socket.on("trip:completed", stopSharingForTrip);
    socket.on("trip:cancelled", stopSharingForTrip);
    return () => {
      socket.off("trip:completed", stopSharingForTrip);
      socket.off("trip:cancelled", stopSharingForTrip);
    };
  }, [activeTrip, socket]);

  useEffect(() => {
    if (!activeTrip) return;
    let active = true;
    let lastSentAt = 0;
    let lastSent: Coordinates | null = null;
    let latest: Coordinates | null = null;
    let requestInFlight = false;
    let pending: Coordinates | null = null;

    const sendLocation = async (coordinates: Coordinates) => {
      if (!active) return;
      if (requestInFlight) {
        pending = coordinates;
        return;
      }

      const now = Date.now();
      const elapsed = now - lastSentAt;
      const moved = lastSent
        ? distanceMeters(lastSent, coordinates) >= 15
        : true;
      if (lastSent && elapsed < 15000 && (elapsed < 5000 || !moved)) return;

      requestInFlight = true;
      lastSentAt = now;
      lastSent = coordinates;
      try {
        const updated = await locationApi.ping(coordinates);
        if (active) {
          setLastPingAt(updated.lastPingAt ?? new Date().toISOString());
          setSharingError(null);
        }
      } catch (error) {
        if (active) {
          setSharingError(
            getApiErrorMessage(error, "Could not share your live location.")
          );
        }
      } finally {
        requestInFlight = false;
        const queued = pending;
        pending = null;
        if (active && queued) void sendLocation(queued);
      }
    };

    if (!navigator.geolocation) {
      setSharingError("Live location is not available in this browser.");
      return () => {
        active = false;
      };
    }

    setSharingError(null);
    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        if (!active) return;
        latest = {
          latitude: coords.latitude,
          longitude: coords.longitude,
          heading: coords.heading ?? undefined,
          speed: coords.speed ?? undefined,
          accuracy: coords.accuracy ?? undefined,
        };
        void sendLocation(latest);
      },
      (error) => {
        if (!active) return;
        setSharingError(
          error.code === error.PERMISSION_DENIED
            ? "Allow location access in your browser to share your live position."
            : error.message || "Could not get your live location."
        );
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
    );
    const heartbeat = window.setInterval(() => {
      if (latest) void sendLocation(latest);
    }, 15000);

    return () => {
      active = false;
      navigator.geolocation.clearWatch(watchId);
      window.clearInterval(heartbeat);
    };
  }, [activeTrip, retry]);

  if (!activeTrip) return null;

  return (
    <div
      role={sharingError ? "alert" : "status"}
      className={`mx-3 mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm sm:mx-4 ${
        sharingError
          ? "border-amber-300 bg-amber-50 text-amber-950"
          : "border-emerald-200 bg-emerald-50 text-emerald-950"
      }`}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5">
          {sharingError ? (
            <ShieldCheck className="size-4 text-amber-700" />
          ) : (
            <Radio className="size-4 animate-pulse text-emerald-700" />
          )}
        </span>
        <div>
          <p className="m-0 font-semibold">
            {sharingError
              ? "Live location needs attention"
              : "Sharing your live location for this trip"}
          </p>
          <p className="mb-0 mt-1 text-xs opacity-80">
            {sharingError ||
              (lastPingAt
                ? `Your customer can follow your vehicle. Updated ${new Date(
                    lastPingAt
                  ).toLocaleTimeString()}.`
                : "Your customer can follow your vehicle as soon as the first GPS update is sent.")}
          </p>
        </div>
      </div>
      {sharingError && (
        <button
          type="button"
          onClick={() => setRetry((current) => current + 1)}
          className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100"
        >
          <RefreshCw className="size-3.5" />
          Retry location sharing
        </button>
      )}
    </div>
  );
}
