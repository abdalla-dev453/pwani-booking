import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Button from "../components/ui/Button";

export default function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    login(form.email, form.password);

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      
      <div className="bg-white rounded-3xl shadow-card p-10 w-full max-w-md">
        
        <h1 className="text-4xl font-bold text-center text-deep mb-8">
          Welcome Back!
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) =>
              updateField("email", e.target.value)
            }
            className="w-full border rounded-xl p-4"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              updateField("password", e.target.value)
            }
            className="w-full border rounded-xl p-4"
          />

          <Button
            type="submit"
            className="w-full hover:bg-green-600 transition"
          >
            Login
          </Button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Don’t have an account?{" "}

          <Link
            to="/register"
            className="text-ocean font-semibold hover:text-green-600 transition"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}