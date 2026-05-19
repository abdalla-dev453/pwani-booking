import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Button from "../components/ui/Button";

export default function RegisterPage() {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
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

    register(
      form.name,
      form.email,
      form.password
    );

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      
      <div className="bg-white rounded-3xl shadow-card p-10 w-full max-w-md">
        
        <h1 className="text-4xl font-bold text-center text-deep mb-8">
          Create Account
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              updateField("name", e.target.value)
            }
            className="w-full border rounded-xl p-4"
          />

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
            Register
          </Button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Already have an account?{" "}

          <Link
            to="/login"
            className="text-ocean font-semibold hover:text-green-600 transition"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}