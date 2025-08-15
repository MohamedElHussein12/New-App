import React, { useMemo, useState } from "react";
import type { Route } from "./+types/orders";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Orders - Restaurant Dashboard" },
    { name: "description", content: "View and filter orders" },
  ];
}

type Order = {
  id: string;
  customer: string;
  status: "New" | "Preparing" | "Ready" | "Completed" | "Cancelled";
  total: string;
  placed: string;
};

const initialOrders: Order[] = [
  { id: "#1027", customer: "Sara Lee", status: "New", total: "$22.40", placed: "12:05" },
  { id: "#1026", customer: "Ana Silva", status: "Ready", total: "$27.10", placed: "11:58" },
  { id: "#1025", customer: "Mark Johnson", status: "Preparing", total: "$18.20", placed: "11:45" },
  { id: "#1024", customer: "Jane Smith", status: "Completed", total: "$42.80", placed: "11:20" },
];

export default function Orders(): JSX.Element {
  const [draftStatus, setDraftStatus] = useState<string>("All");
  const [draftDate, setDraftDate] = useState<string>("");
  const [draftSearch, setDraftSearch] = useState<string>("");

  const [status, setStatus] = useState<string>("All");
  const [date, setDate] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  const filteredOrders = useMemo(() => {
    return initialOrders.filter((o) => {
      let visible = true;
      if (status !== "All") visible = visible && o.status === status;
      if (search) {
        const s = search.toLowerCase();
        visible = visible && (o.id.toLowerCase().includes(s) || o.customer.toLowerCase().includes(s));
      }
      // date is present for future extension; not used in sample data
      return visible;
    });
  }, [status, search, date]);

  function applyFilters(): void {
    setStatus(draftStatus);
    setDate(draftDate);
    setSearch(draftSearch);
  }

  function resetFilters(): void {
    setDraftStatus("All");
    setDraftDate("");
    setDraftSearch("");
    setStatus("All");
    setDate("");
    setSearch("");
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
        <div>
          <label className="block text-sm text-slate-600 mb-1">Status</label>
          <select
            className="border border-slate-300 rounded-lg px-3 py-2 bg-white"
            value={draftStatus}
            onChange={(e) => setDraftStatus(e.target.value)}
          >
            <option>All</option>
            <option>New</option>
            <option>Preparing</option>
            <option>Ready</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-slate-600 mb-1">Date</label>
          <input
            type="date"
            className="border border-slate-300 rounded-lg px-3 py-2 bg-white"
            value={draftDate}
            onChange={(e) => setDraftDate(e.target.value)}
          />
        </div>
        <div className="grow">
          <label className="block text-sm text-slate-600 mb-1">Search</label>
          <input
            type="text"
            placeholder="Order #, customer..."
            className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
            value={draftSearch}
            onChange={(e) => setDraftSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button onClick={applyFilters} className="px-4 py-2 rounded-lg bg-sky-600 text-white">Apply</button>
          <button onClick={resetFilters} className="px-4 py-2 rounded-lg border border-slate-300">Reset</button>
        </div>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl p-4">
        <h2 className="text-base mb-3">Orders</h2>
        <div className="grid gap-1.5">
          <div className="grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600 font-semibold">
            <div>Order #</div>
            <div>Customer</div>
            <div>Status</div>
            <div>Total</div>
            <div>Placed</div>
          </div>
          {filteredOrders.map((o) => (
            <div key={o.id} className="grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg">
              <div>{o.id}</div>
              <div>{o.customer}</div>
              <div>
                <span
                  className={
                    "inline-block px-2 py-0.5 rounded-full text-xs leading-5 text-white " +
                    (o.status === "New"
                      ? "bg-sky-500"
                      : o.status === "Ready"
                      ? "bg-blue-500"
                      : o.status === "Preparing"
                      ? "bg-amber-500"
                      : o.status === "Completed"
                      ? "bg-emerald-500"
                      : "bg-rose-500")
                  }
                >
                  {o.status}
                </span>
              </div>
              <div>{o.total}</div>
              <div>{o.placed}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


