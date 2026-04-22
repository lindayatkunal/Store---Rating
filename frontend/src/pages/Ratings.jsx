import { useEffect, useState } from "react";
import API from "../api/axios"; // ✅ USE API INSTANCE
import { useNavigate } from "react-router-dom";

function Ratings() {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRatings = async () => {
    try {
      const res = await API.get("/rating"); // ✅ cleaner

      console.log(res.data);

      setRatings(res.data.ratings || []);
    } catch (error) {
      console.error(error);

      // 🔥 if token expired → logout
      localStorage.removeItem("token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRatings();
  }, []);

  // 🔄 Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading Ratings...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">

      <h2 className="text-2xl font-bold mb-6">Ratings ⭐</h2>

      {ratings.length === 0 ? (
        <p className="text-gray-400">No ratings found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {ratings.map((rating) => (
            <div
              key={rating.id}
              className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition"
            >
              <h3 className="text-lg font-bold">
                Store: {rating.Store?.name || "N/A"}
              </h3>

              <p className="text-yellow-400 mt-2 text-lg">
                ⭐ {rating.rating} / 5
              </p>

              <p className="text-gray-400 text-sm mt-2">
                {rating.comment || "No comment"}
              </p>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Ratings;