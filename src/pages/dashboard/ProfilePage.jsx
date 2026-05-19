import { useAuth } from "../../context/AuthContext";

import Button from "../../components/ui/Button";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-2xl">
      
      <h1 className="text-5xl font-bold text-deep mb-10">
        Profile
      </h1>

      <div className="bg-white rounded-3xl shadow-card p-8 space-y-6">
        
        <div>
          <p className="text-green-800 mb-1">
            Full Name
          </p>

          <h2 className="text-2xl font-bold">
            {user?.name}
          </h2>
        </div>

        <div>
          <p className=" mb-1 text-green-800">
            Email
          </p>

          <h2 className="text-xl font-bold">
            {user?.email}
          </h2>
        </div>

        <Button onClick={logout} className="hover:bg-green-600">
          Logout
        </Button>
      </div>
    </div>
  );
}