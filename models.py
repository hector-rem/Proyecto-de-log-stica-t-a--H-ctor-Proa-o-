from pydantic import BaseModel

class Producto(BaseModel):
    id: int
    nombre: str
    stock: int
    bodega_id: int
