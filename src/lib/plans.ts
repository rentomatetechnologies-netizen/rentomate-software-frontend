import { useCallback, useEffect, useState } from "react";
import { API_BASE } from "./adminApi";

export interface Plan {
  planDuration: number; // months: 12 or 24
  name: string;
  monthlyRent: number;
  securityDeposit: number;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

// Loads the plan prices the admin has set. There is deliberately no fallback
// price: showing a stale figure would not match what the server charges.
export function usePlans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [failed, setFailed] = useState(false);

  const reload = useCallback(
    () =>
      fetch(`${API_BASE}/api/plans`)
        .then((res) => res.json())
        .then((data) => {
          if (!data.success) throw new Error(data.message);
          setPlans(data.plans);
          setFailed(false);
        })
        .catch(() => setFailed(true)),
    []
  );

  useEffect(() => {
    reload();
  }, [reload]);

  return { plans, failed, reload };
}
