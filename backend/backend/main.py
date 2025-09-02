from fastapi import FastAPI
from pydantic import BaseModel
from database import get_db

app = FastAPI()

class Contagem(BaseModel):
    data: str
    familia: str   # F1, F2, F3
    tipo: str      # GDT ou GDU
    patio: str     # Sul ou Norte
    quantidade: int

# Criar tabelas no SQLite
def init_db():
    conn = get_db()
    conn.execute("""
    CREATE TABLE IF NOT EXISTS contagens (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        data TEXT,
        familia TEXT,
        tipo TEXT,
        patio TEXT,
        quantidade INTEGER
    )
    """)
    conn.commit()

init_db()

@app.post("/contagens")
def add_contagem(c: Contagem):
    conn = get_db()
    conn.execute(
        "INSERT INTO contagens (data,familia,tipo,patio,quantidade) VALUES (?,?,?,?,?)",
        (c.data, c.familia, c.tipo, c.patio, c.quantidade)
    )
    conn.commit()
    return {"message": "Contagem salva com sucesso!"}

@app.get("/contagens")
def list_contagens():
    conn = get_db()
    cur = conn.execute("SELECT * FROM contagens")
    return [dict(row) for row in cur.fetchall()]
