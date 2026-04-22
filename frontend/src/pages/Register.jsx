import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user", // default
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);

      alert("Registered successfully ✅");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Registration failed ❌");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <form
        onSubmit={handleRegister}
        className="bg-gray-800 p-8 rounded-xl w-96 shadow-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Register 🚀
        </h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full mb-4 p-3 rounded bg-gray-700 outline-none"
          onChange={handleChange}
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded bg-gray-700 outline-none"
          onChange={handleChange}
          required
        />

        {/* Address */}
        <input
          type="text"
          name="address"
          placeholder="Address"
          className="w-full mb-4 p-3 rounded bg-gray-700 outline-none"
          onChange={handleChange}
          required
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full mb-4 p-3 rounded bg-gray-700 outline-none"
          onChange={handleChange}
          required
        />

        {/* Role Selection */}
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full mb-6 p-3 rounded bg-gray-700 outline-none"
        >
          <option value="user">Normal User</option>
          <option value="owner">Store Owner</option>
        </select>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-lg"
        >
          Register
        </button>

        {/* Login Redirect */}
        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-green-400 cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}