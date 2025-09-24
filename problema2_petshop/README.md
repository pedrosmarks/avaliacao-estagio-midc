# Petshop System

Sistema simples para gerenciar pets e serviços do petshop.

## O que faz

- Cadastra pets (nome, espécie, tutor)
- Lista pets com busca e filtro
- Remove pets
- Adiciona serviços para pets
- Mostra histórico de serviços

## Stack

- Backend: Python + FastAPI
- Frontend: Angular
- Banco: PostgreSQL

## Como rodar

### Backend
```bash
cd backend-python
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

### Frontend  
```bash
cd frontend-angular
npm install
ng serve
```

### Banco
Criar banco `petshop_db` no PostgreSQL e executar `db/init.sql`.

Configurar no `.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=petshop_db
DB_USER=postgres  
DB_PASSWORD=sua_senha
```

## URLs
- Backend: http://127.0.0.1:8000
- Frontend: http://localhost:4200

## API
- GET /pets - lista pets
- POST /pets - cria pet  
- DELETE /pets/{id} - remove pet
- POST /pets/{id}/servicos - adiciona serviço
- GET /pets/{id}/servicos - lista serviços
- GET /health - status