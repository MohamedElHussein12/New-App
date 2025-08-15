import React from "react";
import { Link, NavLink } from "react-router";

function navLinkClass({ isActive }: { isActive: boolean }): string {
  const base = "block px-3 py-2 rounded-lg hover:bg-slate-100";
  return isActive ? `${base} bg-sky-100 text-sky-700` : base;
}

export default function Sidebar(): JSX.Element {
  return (
    <aside className="bg-white border border-slate-200 rounded-xl p-4 h-fit">
      <nav className="grid gap-1.5">
        <NavLink to="/" end className={navLinkClass}>
          Overview
        </NavLink>
        <NavLink to="/orders" className={navLinkClass}>
          Orders
        </NavLink>
        <NavLink to="/menus" className={navLinkClass}>
          Menus
        </NavLink>
        <NavLink to="/tables" className={navLinkClass}>
          Tables
        </NavLink>
        <NavLink to="/staff" className={navLinkClass}>
          Staff
        </NavLink>
        <NavLink to="/settings" className={navLinkClass}>
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}


