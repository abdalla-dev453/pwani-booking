import { useAuth } from "../../context/AuthContext";

export default function DashboardHome() {
  const { user } = useAuth();

  return (
    <div>
      
      <h1 className="text-5xl font-bold text-deep mb-4">
        Welcome, {user?.name}
      </h1>

      <p className="text-gray-600">
        Manage your bookings and tourism experiences.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        
        <div className="bg-white rounded-3xl shadow-card p-8">
          <h2 className="text-3xl font-bold mb-2">
            3
          </h2>

          <p className="text-gray-500">
            Upcoming Trips
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-card p-8">
          <h2 className="text-3xl font-bold mb-2">
            7
          </h2>

          <p className="text-gray-500">
            Saved Listings
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-card p-8">
          <h2 className="text-3xl font-bold mb-2">
            2
          </h2>

          <p className="text-gray-500">
            Completed Tours
          </p>
        </div>
      </div>
    </div>
  );
}