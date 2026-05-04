const API = "http://localhost:8000";

export const getProductos = async () => {
  const res = await fetch(`${API}/productos`);
  return res.json();
};

export const getRuta = async () => {
  const res = await fetch(`${API}/ruta`);
  return res.json();
};
