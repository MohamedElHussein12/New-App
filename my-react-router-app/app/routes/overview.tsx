import type { Route } from "./+types/overview";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Overview - Restaurant Dashboard" },
    { name: "description", content: "Overview metrics and recent orders" },
  ];
}

export default function Overview(): JSX.Element {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <article className="bg-white border border-slate-200 rounded-xl p-4">
          <h2 className="text-sm text-slate-600 mb-2">Today's Orders</h2>
          <p className="text-3xl font-bold m-0">128</p>
        </article>
        <article className="bg-white border border-slate-200 rounded-xl p-4">
          <h2 className="text-sm text-slate-600 mb-2">Revenue</h2>
          <p className="text-3xl font-bold m-0">$3,420</p>
        </article>
        <article className="bg-white border border-slate-200 rounded-xl p-4">
          <h2 className="text-sm text-slate-600 mb-2">Reservations</h2>
          <p className="text-3xl font-bold m-0">24</p>
        </article>
        <article className="bg-white border border-slate-200 rounded-xl p-4">
          <h2 className="text-sm text-slate-600 mb-2">Avg. Wait Time</h2>
          <p className="text-3xl font-bold m-0">12m</p>
        </article>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl p-4">
        <h2 className="text-base mb-3">Recent Orders</h2>
        <div className="grid gap-1.5">
          <div className="grid grid-cols-[1.2fr_1.8fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600 font-semibold">
            <div>Order #</div>
            <div>Customer</div>
            <div>Status</div>
            <div>Total</div>
          </div>
          <div className="grid grid-cols-[1.2fr_1.8fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg">
            <div>#1024</div>
            <div>Jane Smith</div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded-full text-xs leading-5 text-white bg-emerald-500">
                Completed
              </span>
            </div>
            <div>$42.80</div>
          </div>
          <div className="grid grid-cols-[1.2fr_1.8fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg">
            <div>#1025</div>
            <div>Mark Johnson</div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded-full text-xs leading-5 text-white bg-amber-500">
                Preparing
              </span>
            </div>
            <div>$18.20</div>
          </div>
          <div className="grid grid-cols-[1.2fr_1.8fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg">
            <div>#1026</div>
            <div>Ana Silva</div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded-full text-xs leading-5 text-white bg-blue-500">
                Ready
              </span>
            </div>
            <div>$27.10</div>
          </div>
        </div>
      </section>
    </>
  );
}


