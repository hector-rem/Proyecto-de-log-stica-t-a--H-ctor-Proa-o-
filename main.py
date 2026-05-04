from fastapi import FastAPI
from routes import productos, movimientos

app = FastAPI()

app.include_router(productos.router, prefix="/productos")
app.include_router(movimientos.router, prefix="/movimientos")

@app.get("/ruta")
def calcular_ruta():
    return {
        "origen": "Lomas de Sargentillo",
        "destino": "Centro de Guayaquil",
        "distancia_km": 35,
        "tiempo_min": 50
    }
