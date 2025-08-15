import React, { useMemo, useState } from "react";
import type { Route } from "./+types/menus";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Menus - Restaurant Dashboard" },
    { name: "description", content: "Manage menu items" },
  ];
}

type MenuItem = {
  id: string;
  name: string;
  category: "Appetizers" | "Mains" | "Desserts" | "Beverages";
  price: number;
  availability: "In Stock" | "Low" | "Out";
};

const initialItems: MenuItem[] = [
  { id: "m1", name: "Margherita Pizza", category: "Mains", price: 12, availability: "In Stock" },
  { id: "m2", name: "Caesar Salad", category: "Appetizers", price: 8.5, availability: "In Stock" },
  { id: "m3", name: "Chocolate Lava Cake", category: "Desserts", price: 6.75, availability: "Low" },
];

export default function Menus(): JSX.Element {
  const [items, setItems] = useState<MenuItem[]>(initialItems);

  const counts = useMemo(() => {
    return items.reduce(
      (acc, it) => {
        acc[it.category] += 1;
        return acc;
      },
      { Appetizers: 0, Mains: 0, Desserts: 0, Beverages: 0 } as Record<MenuItem["category"], number>
    );
  }, [items]);

  function addItem(): void {
    const name = prompt("Item name?");
    if (!name) return;
    const categoryInput = prompt("Category (Appetizers, Mains, Desserts, Beverages)?") || "Mains";
    const normalized = categoryInput.trim();
    const category = (['Appetizers','Mains','Desserts','Beverages'].includes(normalized)
      ? (normalized as MenuItem["category"]) : "Mains");
    const priceInput = prompt("Price (e.g., 9.99)?") || "0";
    const price = Number.parseFloat(priceInput);
    const availabilityInput = prompt("Availability (In Stock, Low, Out)?") || "In Stock";
    const availability = (['In Stock','Low','Out'].includes(availabilityInput.trim())
      ? (availabilityInput.trim() as MenuItem["availability"]) : "In Stock");
    const id = `m${Date.now()}`;
    setItems((prev) => [...prev, { id, name, category, price: Number.isFinite(price) ? price : 0, availability }]);
  }

  function availabilityColor(a: MenuItem["availability"]): string {
    return a === "In Stock" ? "bg-emerald-500" : a === "Low" ? "bg-amber-500" : "bg-rose-500";
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Appetizers</h3>
          <p className="text-2xl font-bold">{counts.Appetizers}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Mains</h3>
          <p className="text-2xl font-bold">{counts.Mains}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Desserts</h3>
          <p className="text-2xl font-bold">{counts.Desserts}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Beverages</h3>
          <p className="text-2xl font-bold">{counts.Beverages}</p>
        </div>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base">Menu Items</h2>
          <button onClick={addItem} className="px-3 py-2 rounded-lg bg-sky-600 text-white">Add Item</button>
        </div>
        <div className="grid gap-1.5">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600 font-semibold">
            <div>Name</div>
            <div>Category</div>
            <div>Price</div>
            <div>Availability</div>
          </div>
          {items.map((it) => (
            <div key={it.id} className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg">
              <div>{it.name}</div>
              <div>{it.category}</div>
              <div>${it.price.toFixed(2)}</div>
              <div>
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs leading-5 text-white ${availabilityColor(it.availability)}`}>
                  {it.availability}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


