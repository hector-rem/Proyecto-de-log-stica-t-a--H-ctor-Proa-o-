from fastapi import APIRouter
from database import movimientos

router = APIRouter()

@router.get("/")
def get_movimientos():
    return movimientos
