import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/profile");
        setUser(res.data.user);
      } catch (err) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    fetchProfile();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">

      {/* Sidebar */}
      <div className="w-64 bg-black p-6 border-r border-gray-800">
        <h1 className="text-2xl font-bold mb-10 text-green-400">
          ⭐ Store App
        </h1>

        <nav className="space-y-4">

          <p
            onClick={() => navigate("/dashboard")}
            className="hover:text-green-400 cursor-pointer"
          >
            Dashboard
          </p>

          <p
            onClick={() => navigate("/stores")}
            className="hover:text-green-400 cursor-pointer"
          >
            Stores
          </p>

          <p
            onClick={() => navigate("/ratings")}
            className="hover:text-green-400 cursor-pointer"
          >
            Ratings
          </p>

          {user.role === "admin" && (
            <>
              <p
                onClick={() => navigate("/admin")}
                className="hover:text-green-400 cursor-pointer"
              >
                Admin Panel 👑
              </p>

              <p
                onClick={() => navigate("/add-store")}
                className="hover:text-green-400 cursor-pointer"
              >
                Add Store ➕
              </p>
            </>
          )}

          {user.role === "owner" && (
            <p
              onClick={() => navigate("/owner")}
              className="hover:text-green-400 cursor-pointer"
            >
              Owner Panel 🏪
            </p>
          )}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold">
            Welcome, {user.name} 👋
          </h2>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-lg text-gray-400">Total Stores</h3>
            <p className="text-3xl font-bold mt-2">12</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-lg text-gray-400">Your Ratings</h3>
            <p className="text-3xl font-bold mt-2">5</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-lg text-gray-400">Role</h3>
            <p className="text-3xl font-bold mt-2 capitalize">
              {user.role}
            </p>
          </div>

        </div>

        {/* Role Based Section */}
        <div className="mt-10">

          {user.role === "admin" ? (
            <div className="bg-green-900/20 border border-green-500 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2">
                Admin Controls 👑
              </h3>
              <p>You can manage users, stores and ratings.</p>
            </div>
          ) : (
            <div className="bg-blue-900/20 border border-blue-500 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2">
                User Dashboard 👤
              </h3>
              <p>Browse stores and give ratings.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}