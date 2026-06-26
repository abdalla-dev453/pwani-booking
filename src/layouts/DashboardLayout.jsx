import { Outlet, NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const DashboardLayout = () => {
  const { user } = useAuth();

  const links = [
    { path: "/dashboard", label: "Overview" },
    { path: "/dashboard/profile", label: "Profile" },
    { path: "/listings", label: "Listings" },
  ];

  return (
    <div className='min-h-screen bg-gray-50 flex p-4 gap-6 max-w-[1600px] mx-auto'>

      {/* Detached Floating Sidebar Module */}
      <aside className='w-64 bg-deep text-white hidden md:flex flex-col justify-between py-8 px-6 rounded-[2rem] shadow-xl'>
        <div>
          <div className='px-2 mb-10'>
            <h2 className='text-2xl font-black tracking-tight text-white'>
              Travel<span className='text-sky-400'>Lease</span>
            </h2>
            <p className='text-[11px] text-sky-200/50 uppercase tracking-widest mt-1 font-bold'>Client Portal</p>
          </div>

          <nav className='space-y-1'>
            {links.map ((link) => (
              <NavLink 
                key={link.path}
                to={link.path}
                end={link.path === "/dashboard"}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3.5 rounded-2xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-sky-500 to-ocean text-white shadow-lg shadow-sky-950/40 transform translate-x-1"
                      : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Minimal User Card anchored on sidebar bottom */}
        <div className='bg-white/5 rounded-2xl p-4 flex items-center gap-3 border border-white/5'>
          <div className='w-8 h-8 rounded-xl bg-sky-400/20 text-sky-300 font-bold flex items-center justify-center text-xs'>
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className='min-w-0 flex-1'>
            <p className='text-xs font-bold truncate text-gray-200'>{user?.name || "Explorer"}</p>
            <p className='text-[10px] text-gray-400 truncate mt-0.5'>Logged In</p>
          </div>
        </div>
      </aside>

      {/* Embedded App View Space */}
      <main className='flex-1 p-6 md:p-10 bg-white rounded-[2rem] shadow-card border border-gray-100 overflow-y-auto h-[calc(100vh-2rem)] sticky top-4'>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
