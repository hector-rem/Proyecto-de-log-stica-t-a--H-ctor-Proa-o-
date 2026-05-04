from fastapi import APIRouter
from database import productos

router = APIRouter()

@router.get("/")
def get_productos():
    return productos

@router.post("/")
def add_producto(producto: dict):
    productos.append(producto)
    return {"msg": "Producto agregado"}
