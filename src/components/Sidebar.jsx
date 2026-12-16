
import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  ChartNoAxesCombined,
} from "lucide-react";

function Sidebar() {
  const links = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/students", label: "Students", icon: Users },
    { path: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { path: "/reports", label: "Reports", icon: ChartNoAxesCombined },
  ];

  return (
    <aside className="sidebar">
      <h3>MAIN MENU</h3>

      {links.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === "/"}
          className={({ isActive }) =>
            isActive ? "side-link active" : "side-link"
          }
        >
          <Icon size={19} />
          <span>{label}</span>
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;
