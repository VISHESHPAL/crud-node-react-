import React, { useEffect, useState } from "react";
import api from "../services/api";

const ItemList = ({onEdit}) => {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const res = await api.get("/all");
    console.log(res);

    setItems(res.data.items);
  };

  const deleteItem = async (id) => {
    await api.delete(`${id}`);
  };

  useEffect(() => {
    fetchItems();
  }, []);
  return (
    <>
      <h2>ALL ITEMS</h2>

      {items.map((i) => (
        <div key={i._id}>
          {i.name} - {i.price}
          <button onClick={() => onEdit(i)}></button>
          <button onClick={() => deleteItem(i._id)}></button>
        </div>
      ))}
    </>
  );
};

export default ItemList;
