import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/ui/Button";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header Section with Avatar */}
      <div className="flex items-center space-x-6 mb-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-3xl font-bold text-green-800 shadow-sm">
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>
        <div>
          <h1 className="text-4xl font-bold text-deep">My Profile</h1>
          <p className="text-gray-500 text-sm">Manage your account settings</p>
        </div>
      </div>

      {/* Main Info Card */}
      <div className="bg-white rounded-3xl shadow-card p-8 space-y-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-green-800 mb-1">Full Name</p>
            <h2 className="text-xl font-semibold text-gray-900">{user?.name || "N/A"}</h2>
          </div>

          <div>
            <p className="text-sm font-medium text-green-800 mb-1">Email Address</p>
            <h2 className="text-xl font-semibold text-gray-900">{user?.email || "N/A"}</h2>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Additional Stats/Metadata */}
        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Account Status</p>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
              Active
            </span>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Member Since</p>
            <p className="text-sm font-medium text-gray-900 mt-1" contentEditable="True">January 2026</p>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 flex justify-end">
          <Button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl transition-colors">
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
