"use client";
import React, { useState } from "react";
import { adminFetch } from "@/lib/adminApi";
import { formatINR, type Plan } from "@/lib/plans";

const PLAN_LABELS: Record<number, string> = { 12: "1 Year Plan", 24: "2 Year Plan" };

function PlanCard({ months, plan, onSaved }: { months: number; plan?: Plan; onSaved: () => void }) {
  const [form, setForm] = useState<{ name: string; monthlyRent: string; securityDeposit: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const startEditing = () => {
    setError("");
    setSaved(false);
    setForm({
      name: plan?.name ?? "",
      monthlyRent: plan ? String(plan.monthlyRent) : "",
      securityDeposit: plan ? String(plan.securityDeposit) : "",
    });
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setError("");
    try {
      const res = await adminFetch(`/api/admin/plans/${months}`, {
        method: "PUT",
        body: JSON.stringify({
          name: form.name,
          monthlyRent: Number(form.monthlyRent),
          securityDeposit: Number(form.securityDeposit),
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Failed to save the plan");
        return;
      }
      setForm(null);
      setSaved(true);
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error connecting to server");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-1 focus:ring-[#f26522] focus:border-[#f26522]";

  return (
    <div className="rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-gray-900">{PLAN_LABELS[months]}</p>
          <p className="text-xs text-gray-500">{months} months</p>
        </div>
        {!form && plan && (
          <span className="text-xs font-medium text-[#f26522] bg-[#f26522]/10 rounded-md px-2 py-0.5">{plan.name}</span>
        )}
      </div>

      {form ? (
        <form onSubmit={save} className="mt-4 space-y-3">
          <label className="block text-xs text-gray-500">
            Plan name
            <input required maxLength={40} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`mt-1 ${inputClass}`} />
          </label>
          <label className="block text-xs text-gray-500">
            Monthly rent (₹)
            <input required type="number" min={1} max={100000} step={1} value={form.monthlyRent} onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })} className={`mt-1 ${inputClass}`} />
          </label>
          <label className="block text-xs text-gray-500">
            Refundable deposit (₹)
            <input required type="number" min={1} max={100000} step={1} value={form.securityDeposit} onChange={(e) => setForm({ ...form, securityDeposit: e.target.value })} className={`mt-1 ${inputClass}`} />
          </label>
          {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
          <div className="flex gap-2 pt-1">
            <button type="submit" disabled={saving} className="flex-1 px-3 py-2 text-sm font-medium bg-[#f26522] hover:bg-[#e05a1e] text-white rounded-lg transition-colors disabled:opacity-50">
              {saving ? "Saving..." : "Save plan"}
            </button>
            <button type="button" disabled={saving} onClick={() => setForm(null)} className="px-3 py-2 text-sm text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          {plan ? (
            <>
              <p className="mt-3 text-3xl font-bold text-gray-900">
                {formatINR(plan.monthlyRent)}
                <span className="text-sm font-normal text-gray-500"> / month</span>
              </p>
              <p className="mt-1 text-sm text-gray-500">Refundable deposit {formatINR(plan.securityDeposit)}</p>
            </>
          ) : (
            <p className="mt-3 text-sm text-gray-500">This plan has not been added yet.</p>
          )}
          <button type="button" onClick={startEditing} className="mt-4 w-full px-3 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:border-[#f26522] hover:text-[#f26522] transition-colors">
            {plan ? "Edit plan" : "Add plan"}
          </button>
          {saved && <p role="status" className="mt-2 text-xs text-green-600">Plan saved.</p>}
        </>
      )}
    </div>
  );
}

export default function PlanEditor({ plans, failed, onChanged }: { plans: Plan[]; failed: boolean; onChanged: () => void }) {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl shadow-soft">
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-900">Plans &amp; Pricing</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Changes apply to new registrations and plan changes. Existing customers keep their current rent and deposit.
        </p>
      </div>
      {failed ? (
        <div className="p-6 text-sm text-red-600">
          Could not load the plans from the server.{" "}
          <button type="button" onClick={onChanged} className="underline">Try again</button>
        </div>
      ) : plans.length === 0 ? (
        <p className="p-6 text-sm text-gray-500">Loading plans...</p>
      ) : (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          {[12, 24].map((months) => (
            <PlanCard key={months} months={months} plan={plans.find((p) => p.planDuration === months)} onSaved={onChanged} />
          ))}
        </div>
      )}
    </section>
  );
}
