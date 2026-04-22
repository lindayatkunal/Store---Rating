import { useEffect, useState } from "react";
import axios from "axios";

function Stores() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});

  const token = localStorage.getItem("token");

  const fetchStores = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/store", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStores(res.data.stores);

      // preload user ratings into state
      const initialRatings = {};
      res.data.stores.forEach((store) => {
        if (store.userRating) {
          initialRatings[store.id] = store.userRating;
        }
      });
      setRatings(initialRatings);
    } catch (error) {
      console.error(error);
    }
  };

  const submitRating = async (storeId) => {
    try {
      if (!ratings[storeId]) {
        return alert("Please select rating first ⭐");
      }

      await axios.post(
        "http://localhost:5000/api/rating",
        {
          storeId,
          rating: ratings[storeId],
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Rating submitted ✅");
      fetchStores(); // 🔥 refresh data
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">Stores 🏬</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stores.map((store) => (
          <div key={store.id} className="bg-gray-800 p-4 rounded-lg shadow">
            <h3 className="text-xl font-bold">{store.name}</h3>
            <p className="text-gray-400">{store.address}</p>

            {/* ⭐ Average Rating */}
            <p className="text-yellow-400 mt-2">
              ⭐ Avg: {store.avgRating} ({store.totalRatings} ratings)
            </p>

            {/* 👤 User Rating */}
            <p className="text-blue-400">
              Your Rating: {store.userRating || "Not rated"}
            </p>

            {/* ⭐ Select Rating */}
            <div className="flex gap-2 mt-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`cursor-pointer text-xl ${
                    ratings[store.id] >= star
                      ? "text-yellow-400"
                      : "text-gray-500"
                  }`}
                  onClick={() =>
                    setRatings({ ...ratings, [store.id]: star })
                  }
                >
                  ⭐
                </span>
              ))}
            </div>

            {/* Submit Button */}
            <button
              onClick={() => submitRating(store.id)}
              className="mt-3 bg-green-500 px-3 py-1 rounded hover:bg-green-600"
            >
              {store.userRating ? "Update Rating" : "Submit Rating"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stores;