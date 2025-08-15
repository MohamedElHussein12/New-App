import React, { useEffect, useState } from "react";
import type { Route } from "./+types/settings";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Settings - Restaurant Dashboard" },
    { name: "description", content: "General settings" },
  ];
}

type SettingsModel = {
  name: string;
  currency: "USD" | "EUR" | "GBP";
  tax: number;
  service: number;
  hours: string;
};

const DEFAULTS: SettingsModel = {
  name: "My Restaurant",
  currency: "USD",
  tax: 8.25,
  service: 10,
  hours: "10:00 - 22:00",
};

const KEY = "restaurantSettings.react.v1";

export default function Settings(): JSX.Element {
  const [form, setForm] = useState<SettingsModel>(DEFAULTS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<SettingsModel>;
      setForm((prev) => ({ ...prev, ...parsed }));
    } catch {}
  }, []);

  function save(): void {
    localStorage.setItem(KEY, JSON.stringify(form));
    alert("Settings saved");
  }

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-4">
      <h2 className="text-base mb-4">General Settings</h2>
      <form className="grid gap-4 max-w-xl" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm text-slate-600 mb-1">Restaurant Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-600 mb-1">Currency</label>
            <select
              value={form.currency}
              onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value as SettingsModel["currency"] }))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Tax Rate (%)</label>
            <input
              type="number"
              value={form.tax}
              step={0.01}
              onChange={(e) => setForm((f) => ({ ...f, tax: Number.parseFloat(e.target.value) }))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-600 mb-1">Service Charge (%)</label>
            <input
              type="number"
              value={form.service}
              step={0.5}
              onChange={(e) => setForm((f) => ({ ...f, service: Number.parseFloat(e.target.value) }))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Opening Hours</label>
            <input
              type="text"
              value={form.hours}
              onChange={(e) => setForm((f) => ({ ...f, hours: e.target.value }))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
            />
          </div>
        </div>
        <div>
          <button type="button" onClick={save} className="px-4 py-2 rounded-lg bg-sky-600 text-white">Save Changes</button>
        </div>
      </form>
    </section>
  );
}


