import React, { useEffect, useState } from "react";
import { getProductos } from "../services/api";

function Dashboard() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    getProductos().then(setProductos);
  }, []);

  return (
    <div>
      <h2>Inventario</h2>
      <ul>
        {productos.map(p => (
          <li key={p.id}>
            {p.nombre} - Stock: {p.stock}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
