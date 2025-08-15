import { type RouteConfig } from "@react-router/dev/routes";

export default [
  {
    path: "/",
    file: "routes/dashboard-layout.tsx",
    children: [
      { index: true, file: "routes/overview.tsx" },
      { path: "orders", file: "routes/orders.tsx" },
      { path: "menus", file: "routes/menus.tsx" },
      { path: "tables", file: "routes/tables.tsx" },
      { path: "staff", file: "routes/staff.tsx" },
      { path: "settings", file: "routes/settings.tsx" },
    ],
  },
] satisfies RouteConfig;
