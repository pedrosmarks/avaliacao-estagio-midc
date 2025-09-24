-- Banco petshop

-- Tabela de pets
CREATE TABLE pets (
    id SERIAL PRIMARY KEY,
    nome TEXT NOT NULL,
    especie TEXT NOT NULL CHECK (especie IN ('Cachorro','Gato','Outro')),
    tutor TEXT NOT NULL,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de serviços
CREATE TABLE servicos (
    id SERIAL PRIMARY KEY,
    pet_id INT NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
    descricao TEXT NOT NULL,
    data TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indices
CREATE INDEX idx_pets_nome ON pets(nome);
CREATE INDEX idx_pets_especie ON pets(especie);
CREATE INDEX idx_servicos_pet_id ON servicos(pet_id);
CREATE INDEX idx_servicos_data ON servicos(data);

-- Dados exemplo
INSERT INTO pets (nome, especie, tutor) VALUES 
('Rex', 'Cachorro', 'João Silva'),
('Mimi', 'Gato', 'Maria Santos'),
('Thor', 'Cachorro', 'Carlos Oliveira'),
('Luna', 'Gato', 'Ana Costa'),
('Buddy', 'Cachorro', 'Pedro Lima');

INSERT INTO servicos (pet_id, descricao) VALUES 
(1, 'Banho e tosa'),
(1, 'Vacinação antirrábica'),
(2, 'Consulta veterinária'),
(2, 'Banho'),
(3, 'Tosa'),
(4, 'Consulta e vermífugo'),
(5, 'Banho e tosa completa');