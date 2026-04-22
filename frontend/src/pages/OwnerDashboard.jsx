import { useEffect, useState } from "react";
import axios from "axios";

export default function OwnerDashboard() {
  const [stores, setStores] = useState([]);
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/store/owner/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setStores(res.data.stores);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">
        Store Owner Dashboard 🏪
      </h2>

      {stores.length === 0 ? (
        <div className="bg-gray-800 p-4 rounded">
          <p>No stores found for this owner.</p>
          <p className="text-green-400 mt-2">
            👉 Create a store first using "Add Store"
          </p>
        </div>
      ) : (
        stores.map((store) => (
          <div
            key={store.id}
            className="mb-6 bg-gray-800 p-4 rounded-lg shadow"
          >
            <h3 className="text-xl font-bold">{store.name}</h3>
            <p className="text-gray-400">{store.address}</p>

            <p className="text-yellow-400 mt-2">
              ⭐ Avg Rating: {store.avgRating || 0}
            </p>

            <p>Total Ratings: {store.totalRatings || 0}</p>

            <h4 className="mt-4 font-semibold">
              Users who rated:
            </h4>

            {store.users && store.users.length > 0 ? (
              <ul className="mt-2">
                {store.users.map((u, index) => (
                  <li key={index} className="border-b py-2">
                    {u.name} ({u.email}) → ⭐ {u.rating}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400">No ratings yet</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}