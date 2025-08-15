import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout(): JSX.Element {
  return (
    <main className="max-w-screen-xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
      <Sidebar />
      <section className="grid gap-6">
        <Outlet />
      </section>
    </main>
  );
}


