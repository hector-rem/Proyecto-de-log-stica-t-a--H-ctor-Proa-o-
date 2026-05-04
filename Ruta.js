import React, { useEffect, useState } from "react";
import { getRuta } from "../services/api";

function Ruta() {
  const [ruta, setRuta] = useState(null);

  useEffect(() => {
    getRuta().then(setRuta);
  }, []);

  return (
    <div>
      <h2>Ruta de entrega</h2>
      {ruta && (
        <div>
          <p>Origen: {ruta.origen}</p>
          <p>Destino: {ruta.destino}</p>
          <p>Distancia: {ruta.distancia_km} km</p>
          <p>Tiempo: {ruta.tiempo_min} min</p>
        </div>
      )}
    </div>
  );
}

export default Ruta;
