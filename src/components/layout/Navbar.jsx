import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  const [open, setOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/listings", label: "Listings" },
    { path: "/dashboard", label: "Dashboard" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-ocean hover:text-ocean">
          Pwani Booking
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-ocean font-semibold"
                  : "text-gray-600 hover:text-ocean transition"
              }
            >
              {link.label}
            </NavLink>
          ))}

          {user ? (
            <button
              onClick={logout}
              className="bg-red-500 text-white px-5 py-2 rounded-xl"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-ocean text-white px-5 py-2 rounded-xl"
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="text-gray-700 hover:text-ocean"
              >
                {link.label}
              </NavLink>
            ))}

            {user ? (
              <button
                onClick={logout}
                className="bg-red-500 text-white px-5 py-2 rounded-xl"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-ocean text-white px-5 py-2 rounded-xl"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
