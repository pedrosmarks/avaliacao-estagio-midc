from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import psycopg2
from psycopg2.extras import RealDictCursor
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def conectar_banco():
    try:
        conn = psycopg2.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            port=os.getenv('DB_PORT', '5432'),
            database=os.getenv('DB_NAME', 'petshop_db'),
            user=os.getenv('DB_USER', 'postgres'),
            password=os.getenv('DB_PASSWORD', 'password'),
            cursor_factory=RealDictCursor
        )
        return conn
    except Exception as e:
        print(f"Erro de conexão: {e}")
        raise HTTPException(status_code=500, detail=f"Erro ao conectar banco: {str(e)}")

# Endpoint de saúde
@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/pets")
def listar_pets(busca: str = None, especie: str = None):
    conn = conectar_banco()
    cursor = conn.cursor()
    
    sql = "SELECT * FROM pets WHERE 1=1"
    params = []
    
    if busca:
        sql += " AND nome ILIKE %s"
        params.append(f"%{busca}%")
        
    if especie:
        sql += " AND especie = %s"
        params.append(especie)
        
    sql += " ORDER BY criado_em DESC"
    
    cursor.execute(sql, params)
    pets = cursor.fetchall()
    
    conn.close()
    return pets

@app.post("/pets")
def cadastrar_pet(pet: dict):
    conn = conectar_banco()
    cursor = conn.cursor()
    
    sql = "INSERT INTO pets (nome, especie, tutor) VALUES (%s, %s, %s) RETURNING *"
    cursor.execute(sql, (pet['nome'], pet['especie'], pet['tutor']))
    
    novo_pet = cursor.fetchone()
    conn.commit()
    conn.close()
    
    return novo_pet

@app.delete("/pets/{pet_id}")
def excluir_pet(pet_id: int):
    conn = conectar_banco()
    cursor = conn.cursor()
    
    # Verificar se pet existe
    cursor.execute("SELECT * FROM pets WHERE id = %s", (pet_id,))
    pet = cursor.fetchone()
    
    if not pet:
        conn.close()
        raise HTTPException(status_code=404, detail="Pet não encontrado")
    
    cursor.execute("DELETE FROM pets WHERE id = %s", (pet_id,))
    conn.commit()
    conn.close()
    
    return {"message": "Pet excluído"}

@app.post("/pets/{pet_id}/servicos")
def adicionar_servico(pet_id: int, servico: dict):
    conn = conectar_banco()
    cursor = conn.cursor()
    
    # Verificar se pet existe
    cursor.execute("SELECT * FROM pets WHERE id = %s", (pet_id,))
    pet = cursor.fetchone()
    
    if not pet:
        conn.close()
        raise HTTPException(status_code=404, detail="Pet não encontrado")
    
    sql = "INSERT INTO servicos (pet_id, descricao) VALUES (%s, %s) RETURNING *"
    cursor.execute(sql, (pet_id, servico['descricao']))
    
    novo_servico = cursor.fetchone()
    conn.commit()
    conn.close()
    
    return novo_servico

@app.get("/pets/{pet_id}/servicos")
def listar_servicos(pet_id: int, limite: int = 5):
    conn = conectar_banco()
    cursor = conn.cursor()
    
    # Verificar se pet existe
    cursor.execute("SELECT * FROM pets WHERE id = %s", (pet_id,))
    pet = cursor.fetchone()
    
    if not pet:
        conn.close()
        raise HTTPException(status_code=404, detail="Pet não encontrado")
    
    sql = "SELECT * FROM servicos WHERE pet_id = %s ORDER BY data DESC LIMIT %s"
    cursor.execute(sql, (pet_id, limite))
    
    servicos = cursor.fetchall()
    conn.close()
    
    return servicos