import React, { useState, useEffect } from "react";
import api from "./services/api";

const App = () => {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchItems = async () => {
    const res = await api.get("/all");
    setItems(res.data.items);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const saveItem = async (e) => {
    e.preventDefault();
    if (!name || !price) return;

    if (editId) {
      await api.put(`/${editId}`, { name, price });
      setEditId(null);
    } else {
      await api.post("/create", { name, price });
    }
    setName("");
    setPrice("");
    fetchItems();
  };

  const startEdit = (item) => {
    setName(item.name);
    setPrice(item.price);
    setEditId(item._id);
  };

  const deleteItem = async (id) => {
    await api.delete(`/${id}`);
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">React + Node CRUD</h1>

      <form
        onSubmit={saveItem}
        className="w-full max-w-md bg-white rounded-xl shadow p-6 mb-8 flex flex-col gap-4"
      >
        <input
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          {editId ? "Update" : "Add"} Item
        </button>
      </form>

      <div className="w-full max-w-md space-y-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="flex justify-between items-center bg-white p-4 rounded-lg shadow"
          >
            <span className="text-gray-800 font-medium">
              {item.name} – ₹{item.price}
            </span>
            <div className="space-x-2">
              <button
                onClick={() => startEdit(item)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
              >
                Edit
              </button>
              <button
                onClick={() => deleteItem(item._id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
