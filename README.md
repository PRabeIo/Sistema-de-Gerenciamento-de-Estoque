# Sistema de Gerenciamento de Estoque

Sistema de gerenciamento de estoque em desenvolvimento, com foco em controle de produtos, categorias, usuários e movimentações de entrada e saída.

Atualmente, o **backend e o banco de dados estão implementados**, com **APIs REST prontas para consumo**.  
O **frontend encontra-se em desenvolvimento** e será adicionado futuramente ao repositório.

---

## 📌 Funcionalidades

- Autenticação de usuários com JWT
- Controle de permissões por perfil (Administrador e Funcionário)
- Cadastro e gerenciamento de usuários
- Cadastro e gerenciamento de produtos e categorias
- Controle de estoque por meio de movimentações
- Histórico completo de movimentações
- Soft delete de usuários e produtos (inativação)

---

## 👥 Perfis de Usuário

### Funcionário
- Visualizar produtos
- Realizar movimentações de entrada e saída
- Visualizar histórico de movimentações

### Administrador
- Cadastrar, editar, ativar e desativar usuários
- Cadastrar, editar, ativar e desativar produtos
- Cadastrar categorias
- Visualizar produtos
- Realizar movimentações
- Visualizar histórico de movimentações

---

## 📐 Regras de Negócio

1. Todo produto inicia com quantidade **0** em estoque
2. Movimentações de **entrada** somam quantidade ao produto
3. Movimentações de **saída** subtraem quantidade do produto
4. Não é permitido realizar saída quando o estoque for menor que a quantidade solicitada
5. Toda movimentação deve ser realizada por um usuário autenticado
6. A quantidade do produto **não pode ser alterada diretamente**, apenas via movimentações
7. Usuários e produtos não são deletados fisicamente, apenas **inativados (soft delete)**, preservando o histórico

---

## 🔐 Autenticação

O sistema utiliza **JWT (JSON Web Token)** para autenticação e autorização de usuários.  
As permissões são controladas de acordo com o perfil do usuário (Administrador ou Funcionário).

---

## 🔗 Endpoints da API

### Autenticação
- `POST /api/login`

### Usuários
- `POST /api/usuarios` (Restrito: Administrador)
- `GET /api/usuarios`
- `PUT /api/usuarios/:id`
- `PATCH /api/usuarios/:id/desativar` (Restrito: Administrador)
- `PATCH /api/usuarios/:id/reativar` (Restrito: Administrador)

### Categorias
- `POST /api/categorias` (Restrito: Administrador)
- `PUT /api/categorias/:id` (Restrito: Administrador)
- `GET /api/categorias`

### Produtos
- `POST /api/produtos` (Restrito: Administrador)
- `GET /api/produtos`
- `PUT /api/produtos/:id` (Restrito: Administrador)
- `PATCH /api/produtos/:id/desativar` (Restrito: Administrador)
- `PATCH /api/produtos/:id/reativar` (Restrito: Administrador)

### Movimentações
- `POST /api/movimentacoes`
- `GET /api/movimentacoes/produto/:produto_id`
- `GET /api/movimentacoes/categoria/:categoria_id`

---

## 🛠 Tecnologias Utilizadas

- Node.js
- JavaScript
- PostgreSQL (Supabase)
- Autenticação com JWT
- Controle de permissões (RBAC)
- APIs REST

---

## 📂 Estrutura do Projeto

```
Sistema-de-Gerenciamento-de-Estoque/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .gitignore
│   ├── database.sql
│   ├── example.env
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   └── README.md
└── README.md
```

## 🧪 Status do Projeto

- ✅ Backend implementado
- ✅ Banco de dados modelado
- ✅ APIs funcionais
- 🚧 Frontend em desenvolvimento

## ▶️ Como executar o projeto localmente

### Pré-requisitos
- Node.js (versão 18 ou superior)
- Banco de dados PostgreSQL
- Git

### Passo a passo

#### 1. Clone o repositório:
```bash
git clone https://github.com/PRabeIo/Sistema-de-Gerenciamento-de-Estoque.git
```

#### 2. Acesse a pasta de backend:

```bash
cd Sistema-de-Gerenciamento-de-Estoque/backend
```

#### 3. Instale as dependências:

```bash
npm install
```
#### 4. Crie o banco de dados no Supabase
- Acesse o painel do Supabase
- Crie um novo projeto
- Salve a senha do seu projeto DB_PASSWORD
- Vá até o menu SQL Editor
- Execute o script presente no arquivo database.sql deste repositório para criar as tabelas do sistema
- Após a criação, vá em Project Overview, na parte superior clique em "Connect"
- Em Connection String clique em "View parameters" e copie: DB_HOST, DB_USER,DB_DATABASE e DB_PORT

#### 5. Configure as variáveis de ambiente

- Renomeie o arquivo example.env para .env
- Edite o arquivo .env e preencha com os dados do seu banco no Supabase:

```bash
PORT=3001

DB_HOST=seu_host_aqui
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=seu_banco
DB_PORT=5432

JWT_SECRET=definida_no_passo_6
``` 
#### 6. Configurar JWT_SECRET

Este projeto utiliza autenticação própria com JWT.
A chave JWT_SECRET é usada para assinar e validar os tokens de autenticação.

Essa chave NÃO é fornecida pelo Supabase e deve ser gerada pelo próprio usuário.

Para gerar uma chave segura, execute no terminal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copie o valor gerado e adicione ao arquivo .env:

JWT_SECRET=valor_gerado

#### 7. Inicie o Servidor

```bash
npm run dev
```
#### 8. A API estará disponível em:

http://localhost:3001

É possível testar as APIs usando o ThunderClient ou Postman no seu ambiente de desenvolvimento.








