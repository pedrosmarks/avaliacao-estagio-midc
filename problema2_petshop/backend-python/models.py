from pydantic import BaseModel

class Pet(BaseModel):
    nome: str
    especie: str
    tutor: str

class Servico(BaseModel):
    descricao: str