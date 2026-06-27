import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
// FIX: Using only the most standard, bulletproof font-awesome icons to avoid package version crashes
import { FaBars, FaTimes, FaUser } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/listings", label: "Listings" },
    { path: "/dashboard", label: "Dashboard" },
  ];

  // Close dropdown when clicking outside safely
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo Branding */}
        <Link to="/" className="flex items-center space-x-2 group bg-ocean px-4 py-2 rounded-3xl">
          <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-red-800 font-black text-lg shadow-sm">
            T
          </div>
          <span className="text-2xl font-black tracking-tight text-gray-900">
            TravelLease
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `text-md font-medium relative py-2 transition-colors duration-200 ${
                    isActive ? "text-ocean font-semibold" : "text-gray-500 hover:text-gray-900"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Authentication Section */}
          <div className="flex items-center border-l border-gray-200 pl-6">
            {user ? (
              /* Safe Dropdown Module */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-3 bg-gray-50 hover:bg-gray-100 p-1.5 pr-3 rounded-full transition-colors focus:outline-none"
                >
                  <div className="w-8 h-8 bg-ocean text-white font-bold rounded-full flex items-center justify-center text-sm">
                    {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  {/* FIX: Removed the .split() method call to prevent undefined property crashes */}
                  <span className="text-sm font-semibold text-gray-700 max-w-[100px] truncate">
                    {user?.name || "Account"}
                  </span>
                  <span className="text-xs text-gray-400">▼</span>
                </button>

                {/* Dropdown Menu Overlay */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                    <div className="px-4 py-2.5 border-b border-gray-50">
                      <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                      <p className="text-sm font-bold text-gray-800 truncate">{user?.email || "User"}</p>
                    </div>
                    
                    <Link
                      to="/dashboard/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <FaUser className="text-gray-400 text-xs" />
                      <span>My Profile</span>
                    </Link>
                    
                    <Link
                      to="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <FaUser className="text-gray-400 text-xs" />
                      <span>Dashboard</span>
                    </Link>
                    
                    <hr className="border-gray-50 my-1" />
                    
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <span className="text-red-400 text-xs">✕</span>
                      <span className="font-medium">Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
              >
                Sign In
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-xl p-2 rounded-xl text-gray-600 hover:bg-gray-50 focus:outline-none"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Drawer Menu Layout */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-6 space-y-4">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-medium ${
                    isActive ? "bg-ocean/10 text-ocean font-bold" : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-100">
            {user ? (
              <div className="space-y-3">
                <p className="text-sm font-bold text-gray-800 px-4">{user?.name}</p>
                <button
                  onClick={() => {
                    setOpen(false);
                    logout();
                  }}
                  className="w-full bg-red-50 text-red-600 font-semibold py-3 rounded-xl text-center text-sm"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="block w-full bg-ocean text-white font-semibold py-3 rounded-xl text-center text-sm"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
