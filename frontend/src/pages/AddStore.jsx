import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddStore() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [owners, setOwners] = useState([]);
  const [ownerId, setOwnerId] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🔥 Fetch owners
  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/users?role=owner",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOwners(res.data.users);
      } catch (error) {
        console.error("Error fetching owners:", error);
      }
    };

    fetchOwners();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!ownerId) {
      return alert("Please select a store owner ❗");
    }

    try {
      await axios.post(
        "http://localhost:5000/api/store",
        { name, address, ownerId }, // ✅ IMPORTANT
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Store added successfully ✅");
      navigate("/stores");
    } catch (error) {
      console.error(error);
      alert("Failed to add store ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-lg w-96 shadow"
      >
        <h2 className="text-xl font-bold mb-4">Add Store 🏬</h2>

        {/* Store Name */}
        <input
          type="text"
          placeholder="Store Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 p-2 rounded bg-gray-700 outline-none"
          required
        />

        {/* Address */}
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full mb-3 p-2 rounded bg-gray-700 outline-none"
          required
        />

        {/* Owner Dropdown */}
        <select
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
          className="w-full mb-4 p-2 rounded bg-gray-700 outline-none"
        >
          <option value="">Select Store Owner</option>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.name} ({owner.email})
            </option>
          ))}
        </select>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 py-2 rounded"
        >
          Add Store
        </button>
      </form>
    </div>
  );
}

export default AddStore;