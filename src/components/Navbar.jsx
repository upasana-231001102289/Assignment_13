
import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <GraduationCap size={27} />
        <span>AttendEase</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/students">Students</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/reports">Reports</Link>
      </div>
    </nav>
  );
}

export default Navbar;
