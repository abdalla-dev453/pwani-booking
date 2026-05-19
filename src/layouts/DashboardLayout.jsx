import { Outlet, NavLink  } from 'react-router-dom'


const DashboardLayout = () => {

  const links = [
    {
      path: "/dashboard",
      label: "Overview",
    },

    {
      path: "/dashboard/profile",
      label: "Profile",
    },

  ];


  return (
    <div className='min-h-screen flex'>

      {/**sidebar */}
      <aside className='w-64 bg-deep text-white p-6 hidden md:block'>
        <h2 className='text-2xl font-bold mb-10'>
          Dashboard
        </h2>

        <nav>
          {links.map ((link) => (
            <NavLink 
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? "block bg-ocean px-4 py-3 rounded-xl"
                : "block hover:bg-white/10 px-44 py-3 rounded-xl"
            }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

      </aside>

      {/** content */}
      <main className='flex-1 p-6 bg-gray-60'>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;