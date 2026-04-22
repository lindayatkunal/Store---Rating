import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Admin() {
  const [stats, setStats] = useState({
    users: 0,
    stores: 0,
    ratings: 0,
  });

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/stats");
      setStats(res.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Panel 👑</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-gray-400">Total Users</h3>
          <p className="text-3xl font-bold">{stats.users}</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-gray-400">Total Stores</h3>
          <p className="text-3xl font-bold">{stats.stores}</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-gray-400">Total Ratings</h3>
          <p className="text-3xl font-bold">{stats.ratings}</p>
        </div>

      </div>
    </div>
  );
}