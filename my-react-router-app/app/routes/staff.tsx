import React, { useState } from "react";
import type { Route } from "./+types/staff";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Staff - Restaurant Dashboard" },
    { name: "description", content: "Manage staff" },
  ];
}

type StaffMember = {
  id: string;
  name: string;
  role: string;
  shift: "Day" | "Evening" | "Night";
  status: "On Duty" | "Break" | "Off";
};

const initialStaff: StaffMember[] = [
  { id: "s1", name: "Emily Carter", role: "Manager", shift: "Day", status: "On Duty" },
  { id: "s2", name: "Liam Brown", role: "Server", shift: "Evening", status: "Break" },
  { id: "s3", name: "Ava Wilson", role: "Chef", shift: "Day", status: "On Duty" },
  { id: "s4", name: "Noah Davis", role: "Bartender", shift: "Night", status: "Off" },
];

export default function Staff(): JSX.Element {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff);

  function addStaff(): void {
    const name = prompt("Staff name?");
    if (!name) return;
    const role = prompt("Role?") || "Staff";
    const shiftInput = prompt("Shift (Day/Evening/Night)?") || "Day";
    const shift = (["Day", "Evening", "Night"].includes(shiftInput.trim())
      ? (shiftInput.trim() as StaffMember["shift"]) : "Day");
    const statusInput = prompt("Status (On Duty/Break/Off)?") || "On Duty";
    const status = (["On Duty", "Break", "Off"].includes(statusInput.trim())
      ? (statusInput.trim() as StaffMember["status"]) : "On Duty");
    const id = `s${Date.now()}`;
    setStaff((prev) => [...prev, { id, name, role, shift, status }]);
  }

  function statusColor(s: StaffMember["status"]): string {
    return s === "On Duty" ? "bg-emerald-500" : s === "Break" ? "bg-amber-500" : "bg-rose-500";
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-base">Staff</h2>
        <button onClick={addStaff} className="px-3 py-2 rounded-lg bg-sky-600 text-white">Add Staff</button>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="grid gap-1.5">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600 font-semibold">
            <div>Name</div>
            <div>Role</div>
            <div>Shift</div>
            <div>Status</div>
          </div>
          {staff.map((m) => (
            <div key={m.id} className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-3 p-3 border border-slate-200 rounded-lg">
              <div>{m.name}</div>
              <div>{m.role}</div>
              <div>{m.shift}</div>
              <div>
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs leading-5 text-white ${statusColor(m.status)}`}>
                  {m.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


