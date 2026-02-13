-- ================================
-- TABELA: USUARIOS
-- ================================
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (
        role IN ('ADMIN', 'FUNCIONARIO')
    ),
    telefone VARCHAR(20) created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ================================
-- TABELA: CATEGORIAS
-- ================================
CREATE TABLE categorias (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT TRUE
);

-- ================================
-- TABELA: PRODUTOS
-- ================================
CREATE TABLE produtos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    quantidade INTEGER NOT NULL DEFAULT 0,
    categoria_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT TRUE,
    CONSTRAINT fk_categoria FOREIGN KEY (categoria_id) REFERENCES categorias (id) ON DELETE RESTRICT
);

-- ================================
-- TABELA: MOVIMENTACOES
-- ================================
CREATE TABLE movimentacoes (
    id SERIAL PRIMARY KEY,
    produto_id INTEGER NOT NULL,
    usuario_id INTEGER NOT NULL,
    tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('ENTRADA', 'SAIDA')),
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    data TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_produto FOREIGN KEY (produto_id) REFERENCES produtos (id) ON DELETE RESTRICT,
    CONSTRAINT fk_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE RESTRICT
);

-- ================================
-- FUNÇÃO: ATUALIZAR ESTOQUE AUTOMATICAMENTE
-- ================================
CREATE OR REPLACE FUNCTION atualizar_estoque()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.tipo = 'ENTRADA' THEN
        UPDATE produtos
        SET quantidade = quantidade + NEW.quantidade
        WHERE id = NEW.produto_id;

    ELSIF NEW.tipo = 'SAIDA' THEN

        IF (SELECT quantidade FROM produtos WHERE id = NEW.produto_id) < NEW.quantidade THEN
            RAISE EXCEPTION 'Estoque insuficiente para saída';
        END IF;

        UPDATE produtos
        SET quantidade = quantidade - NEW.quantidade
        WHERE id = NEW.produto_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ================================
-- TRIGGER: CHAMA A FUNÇÃO AO INSERIR MOVIMENTAÇÃO
-- ================================
CREATE TRIGGER trigger_atualizar_estoque
AFTER INSERT ON movimentacoes
FOR EACH ROW
EXECUTE FUNCTION atualizar_estoque();