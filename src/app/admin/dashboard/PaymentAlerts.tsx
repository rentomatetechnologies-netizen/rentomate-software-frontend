"use client";
import React, { useState } from "react";
import { adminFetch } from "@/lib/adminApi";

export interface PaymentAlert {
  id: string;
  type: string;
  severity: "CRITICAL" | "WARNING" | "INFO";
  status: "OPEN" | "RESOLVED";
  title: string;
  detail: string | null;
  amountPaise: number | null;
  customerName: string | null;
  contact: string | null;
  eventAt: string;
}

const SEVERITY: Record<PaymentAlert["severity"], { label: string; tone: string }> = {
  CRITICAL: { label: "Urgent", tone: "bg-red-100 text-red-700" },
  WARNING: { label: "Warning", tone: "bg-amber-100 text-amber-700" },
  INFO: { label: "Info", tone: "bg-gray-100 text-gray-600" },
};

const formatWhen = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

export default function PaymentAlerts({ alerts, failed, onChanged }: { alerts: PaymentAlert[] | null; failed: boolean; onChanged: () => Promise<void> }) {
  const [showResolved, setShowResolved] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");

  const resolve = async (id: string) => {
    setBusyId(id);
    setError("");
    try {
      const res = await adminFetch(`/api/admin/alerts/${id}/resolve`, { method: "POST" });
      const data = await res.json();
      if (data.success) await onChanged();
      else setError(data.message || "Could not update the alert");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error connecting to server");
    } finally {
      setBusyId("");
    }
  };

  const visible = (alerts ?? []).filter((a) => (a.status === "RESOLVED") === showResolved);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-soft">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-gray-100">
        <div className="flex gap-2">
          {[false, true].map((resolved) => (
            <button
              key={String(resolved)}
              type="button"
              aria-pressed={showResolved === resolved}
              onClick={() => setShowResolved(resolved)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${showResolved === resolved ? "bg-[#f26522]/10 text-[#f26522]" : "text-gray-500 hover:text-gray-900"}`}
            >
              {resolved ? "Resolved" : "Open"}
            </button>
          ))}
        </div>
        <button type="button" onClick={onChanged} className="text-sm text-[#f26522] hover:underline">Refresh</button>
      </div>

      {error && <p role="alert" className="px-4 sm:px-6 pt-4 text-sm text-red-600">{error}</p>}

      {failed ? (
        <p className="p-8 text-center text-sm text-red-600">Could not load alerts from the server.</p>
      ) : alerts === null ? (
        <p className="p-8 text-center text-sm text-gray-500">Loading...</p>
      ) : visible.length === 0 ? (
        <p className="p-8 text-center text-sm text-gray-500">{showResolved ? "Nothing resolved yet." : "No open alerts."}</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {visible.map((a) => (
            <li key={a.id} className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-start gap-3">
              <span className={`self-start shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${SEVERITY[a.severity].tone}`}>{SEVERITY[a.severity].label}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">
                  {a.title}
                  {a.amountPaise !== null && <span className="font-normal text-gray-500"> · ₹{(a.amountPaise / 100).toLocaleString("en-IN")}</span>}
                </p>
                {a.detail && <p className="mt-0.5 text-sm text-gray-600 break-words">{a.detail}</p>}
                <p className="mt-1 text-xs text-gray-500">
                  {[a.customerName ?? "Unknown customer", a.contact, formatWhen(a.eventAt)].filter(Boolean).join(" · ")}
                </p>
              </div>
              {a.status === "OPEN" && (
                <button
                  type="button"
                  disabled={busyId === a.id}
                  onClick={() => resolve(a.id)}
                  className="self-start shrink-0 px-3 py-1.5 text-sm text-gray-700 border border-gray-200 rounded-lg hover:border-[#f26522] hover:text-[#f26522] transition-colors disabled:opacity-50"
                >
                  {busyId === a.id ? "Saving..." : "Mark resolved"}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
