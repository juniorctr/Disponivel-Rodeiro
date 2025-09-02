import sqlite3

def get_db():
    conn = sqlite3.connect("contagem.db")
    conn.row_factory