import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Register() {
  const { register: registerUser, loading, error, token } = useAuth();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data: any) => registerUser(data);

  // If logged in already -> go to tasks
  useEffect(() => {
    if (token) navigate("/");
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 border border-gray-700 w-full max-w-md p-8 rounded-xl shadow-lg">

        {/* Heading */}
        <h2 className="text-3xl font-bold mb-6 text-center text-white tracking-wide">
          Create Account
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Username */}
          <div>
            <label className="text-gray-400 text-sm">Username</label>
            <input
              {...register("username")}
              placeholder="Enter username"
              className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 
                         text-gray-200 placeholder-gray-500 focus:ring-2 
                         focus:ring-indigo-500 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-400 text-sm">Email</label>
            <input
              {...register("email")}
              placeholder="Enter email"
              className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 
                         text-gray-200 placeholder-gray-500 focus:ring-2 
                         focus:ring-indigo-500 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-400 text-sm">Password</label>
            <input
              {...register("password")}
              type="password"
              placeholder="Enter password"
              className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 
                         text-gray-200 placeholder-gray-500 focus:ring-2 
                         focus:ring-indigo-500 transition"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-center font-medium">
              {error}
            </p>
          )}

          {/* Register Button */}
          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold 
                       py-2.5 rounded-lg transition disabled:opacity-60 tracking-wide"
            disabled={loading}
          >
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        {/* --- Divider + Login Link --- */}
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            Already have an account?
            <Link
              to="/login"
              className="ml-1 text-indigo-400 hover:text-indigo-300 transition font-medium underline-offset-4 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
