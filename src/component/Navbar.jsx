import { NavLink } from "react-router-dom";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-md transition ${
      isActive
        ? "bg-blue-500 text-white"
        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
    }`;

  return (
    <nav className="bg-white shadow-md px-6 py-3">
      <div className="flex justify-between items-center">
        <div className="text-xl font-bold text-red-600">YouthRobe</div>

        {/* Hamburger for small screens */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        {/* Links for medium+ screens */}
        <div className="hidden md:flex gap-4">
          <NavLink to="/" className={linkClass}>
            Start
          </NavLink>
          <NavLink to="/input" className={linkClass}>
            Input
          </NavLink>
          <NavLink to="/upload" className={linkClass}>
            Upload/Record
          </NavLink>
          <NavLink to="/camera" className={linkClass}>
            Camera
          </NavLink>
          <NavLink to="/preview" className={linkClass}>
            Preview
          </NavLink>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden mt-2 flex flex-col gap-2">
          <NavLink to="/" className={linkClass} onClick={() => setIsOpen(false)}>
            Start
          </NavLink>
          <NavLink to="/input" className={linkClass} onClick={() => setIsOpen(false)}>
            Input
          </NavLink>
          <NavLink to="/upload" className={linkClass} onClick={() => setIsOpen(false)}>
            Upload/Record
          </NavLink>
          <NavLink to="/camera" className={linkClass} onClick={() => setIsOpen(false)}>
            Camera
          </NavLink>
          <NavLink to="/preview" className={linkClass} onClick={() => setIsOpen(false)}>
            Preview
          </NavLink>
        </div>
      )}
    </nav>
  );
}
