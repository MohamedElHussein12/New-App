import type { Route } from "./+types/tables";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tables - Restaurant Dashboard" },
    { name: "description", content: "Table availability and floor" },
  ];
}

export default function Tables(): JSX.Element {
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Available</h3>
          <p className="text-2xl font-bold text-emerald-600">8</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Occupied</h3>
          <p className="text-2xl font-bold text-rose-600">5</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Reserved</h3>
          <p className="text-2xl font-bold text-amber-600">3</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm text-slate-600 mb-1">Cleaning</h3>
          <p className="text-2xl font-bold text-blue-600">2</p>
        </div>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl p-4">
        <h2 className="text-base mb-3">Floor</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { id: "T1", status: "Available", color: "bg-emerald-500" },
            { id: "T2", status: "Occupied", color: "bg-rose-500" },
            { id: "T3", status: "Reserved", color: "bg-amber-500" },
            { id: "T4", status: "Cleaning", color: "bg-blue-500" },
            { id: "T5", status: "Available", color: "bg-emerald-500" },
            { id: "T6", status: "Occupied", color: "bg-rose-500" },
            { id: "T7", status: "Available", color: "bg-emerald-500" },
            { id: "T8", status: "Reserved", color: "bg-amber-500" },
            { id: "T9", status: "Available", color: "bg-emerald-500" },
            { id: "T10", status: "Cleaning", color: "bg-blue-500" },
            { id: "T11", status: "Occupied", color: "bg-rose-500" },
            { id: "T12", status: "Available", color: "bg-emerald-500" },
          ].map((t) => (
            <div key={t.id} className="border border-slate-200 rounded-lg p-3 text-center">
              <p className="font-semibold">{t.id}</p>
              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs leading-5 text-white ${t.color}`}>
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


