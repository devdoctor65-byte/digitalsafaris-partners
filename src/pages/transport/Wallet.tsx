import { useEffect, useState } from "react";
import { ArrowDownToLine, CreditCard, Wallet } from "lucide-react";
import walletApi from "../../api/transport/walletApi";
import { getApiErrorMessage } from "../../api/axios";
import type { Payout, Wallet as PartnerWallet } from "../../types";
import {
  ApiFeedback,
  PageHeader,
  StatusBadge,
} from "../../components/layout/Layout";
import { TransportLayout } from "./Dashboard";
import { formatCurrency as formatMoney } from "../../utils/formatCurrency";

export function TransportPaymentsPage() {
  const [wallet, setWallet] = useState<PartnerWallet | null>(null);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function loadWallet() {
      setLoading(true);
      setError("");
      try {
        const [walletResult, payoutResult] = await Promise.all([
          walletApi.get(),
          walletApi.transactions({ limit: 100 }),
        ]);
        if (!cancelled) {
          setWallet(walletResult);
          setPayouts(payoutResult.data);
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(
            getApiErrorMessage(requestError, "Could not load transport wallet.")
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadWallet();
    return () => {
      cancelled = true;
    };
  }, [reload]);

  const currency = wallet?.currency ?? "KES";
  const summary = [
    {
      label: "Total earnings",
      value: wallet?.totalEarned ?? 0,
      detail: "Lifetime transport earnings",
      icon: <Wallet size={19} />,
    },
    {
      label: "Pending payout",
      value: wallet?.pendingPayout ?? 0,
      detail: "Awaiting processing",
      icon: <CreditCard size={19} />,
    },
    {
      label: "Available balance",
      value: wallet?.balance ?? 0,
      detail: wallet?.payoutFrequency ?? "Payout schedule not set",
      icon: <ArrowDownToLine size={19} />,
    },
  ];

  return (
    <TransportLayout>
      <div className="w-full [&_.page-header]:mb-4 [&_.page-header_h1]:text-[2rem] [&_.page-header_p]:text-[.84rem] max-[760px]:[&_.page-header_h1]:text-[1.65rem]">
        <PageHeader
          title="Payments & Payouts"
          subtitle="Track transport earnings and payout activity."
          action={
            <button
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--text)] hover:bg-[#fffaf1] disabled:opacity-60"
              type="button"
              onClick={() => setReload((current) => current + 1)}
              disabled={loading}
            >
              Refresh
            </button>
          }
        />
        <ApiFeedback
          loading={loading}
          error={error}
          onRetry={() => setReload((current) => current + 1)}
        />
        <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {summary.map(({ label, value, detail, icon }) => (
            <article
              key={label}
              className="flex min-h-[132px] flex-col justify-between rounded-xl border border-[rgba(130,110,92,.14)] bg-[rgba(255,252,247,.92)] p-4 shadow-[0_3px_12px_rgba(36,22,13,.035)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[var(--text-soft)]">
                  {label}
                </span>
                <span className="grid size-9 place-items-center rounded-xl bg-[#faecd5] text-[#925719]">
                  {icon}
                </span>
              </div>
              <strong className="mt-3 text-2xl font-semibold tracking-tight text-[#30271f]">
                {formatMoney(value, currency)}
              </strong>
              <span className="mt-1 text-[11px] capitalize text-[var(--text-muted)]">
                {detail}
              </span>
            </article>
          ))}
        </div>

        <section className="overflow-hidden rounded-xl border border-[rgba(130,110,92,.14)] bg-[rgba(255,252,247,.92)] shadow-[0_2px_8px_rgba(36,22,13,.025)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(130,110,92,.1)] px-4 py-3">
            <div>
              <h2 className="m-0 text-sm font-bold text-[#302a24]">
                Payout history
              </h2>
              <p className="mb-0 mt-1 text-[11px] text-[var(--text-muted)]">
                {payouts.length} recent {payouts.length === 1 ? "record" : "records"}
              </p>
            </div>
          </div>
          <ApiFeedback
            loading={loading}
            error={error}
            onRetry={() => setReload((current) => current + 1)}
          />
          {payouts.length ? (
            <>
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[700px] border-collapse [&_th]:border-b [&_th]:border-[rgba(130,110,92,.09)] [&_th]:bg-[rgba(247,241,232,.65)] [&_th]:px-3 [&_th]:py-3 [&_th]:text-left [&_th]:text-xs [&_th]:font-semibold [&_th]:text-[#302a24] [&_td]:border-b [&_td]:border-[rgba(130,110,92,.09)] [&_td]:px-3 [&_td]:py-3 [&_td]:text-left [&_td]:text-xs [&_td]:text-[#514940]">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Reference</th>
                      <th>Method</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payouts.map((payout) => (
                      <tr key={payout._id}>
                        <td>
                          {new Date(
                            payout.processedAt ?? payout.createdAt
                          ).toLocaleDateString()}
                        </td>
                        <td>{payout.reference}</td>
                        <td>{payout.method.toUpperCase()}</td>
                        <td>{formatMoney(payout.amount, currency)}</td>
                        <td>
                          <StatusBadge status={payout.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid gap-3 p-3 lg:hidden">
                {payouts.map((payout) => (
                  <article
                    key={payout._id}
                    className="rounded-xl border border-[#e9dfd1] bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="m-0 text-[10px] font-semibold uppercase tracking-wide text-[#817568]">
                          {payout.reference}
                        </p>
                        <p className="mb-0 mt-1 text-lg font-semibold text-[#30271f]">
                          {formatMoney(payout.amount, currency)}
                        </p>
                      </div>
                      <StatusBadge status={payout.status} />
                    </div>
                    <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-[#f0e9df] pt-3 text-xs text-[#756d64]">
                      <span>
                        {new Date(
                          payout.processedAt ?? payout.createdAt
                        ).toLocaleDateString()}
                      </span>
                      <span>{payout.method.toUpperCase()}</span>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : !loading ? (
            <div className="p-8 text-center text-sm text-[var(--text-muted)]">
              No payouts have been recorded yet.
            </div>
          ) : null}
        </section>
      </div>
    </TransportLayout>
  );
}
