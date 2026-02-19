# MobilePos

Aplicação para gerenciamento de posts acadêmicos. Basicamente professores podem criar e gerenciar posts, enquanto alunos podem visualizar.

## Stack

**Backend:** Node.js, Express, JWT, bcrypt

**Mobile:** React Native com Expo

## Rodando o projeto

Primeiro suba o backend:

```bash
cd backend
npm install
npm run dev
```

Depois o mobile (em outro terminal):

```bash
cd mobile
npm install
npx expo start
```

Aperta `w` pra abrir no navegador ou escaneia o QR code no Expo Go.

## Login

- Professor: `professor@email.com` / `123456`
- Aluno: `aluno@email.com` / `123456`

## O que cada um faz

**Professor:**
- Cria, edita e exclui posts
- Gerencia outros professores
- Acessa a tela de Posts pra gerenciar tudo

**Aluno:**
- Visualiza os posts na Home
- Gerencia outros alunos
- Pode buscar posts por palavra-chave

## Telas

- **Login** - autenticação com email e senha
- **Home** - lista de posts com busca, todo mundo vê
- **Posts** - gerenciamento de posts (só professor)
- **VisualizarPost** - post completo
- **CriarPost / EditarPost** - formulários de post
- **Professores / Alunos** - lista de usuários
- **CriarProfessor / CriarAluno** - cadastro de usuário
- **EditarUsuario** - edição de dados

## Estrutura básica

```
backend/
  src/
    controllers/   -> lógica de negócio
    routes/        -> definição dos endpoints
    middlewares/   -> autenticação e autorização
    config/        -> configurações (jwt secret, etc)
  data/            -> JSONs que guardam os dados

mobile/
  src/
    screens/       -> todas as telas
    components/    -> Header, Button, Input, PostCard, UserCard
    contexts/      -> AuthContext (login, logout, dados do user)
    hooks/         -> useFetch, useSearch, useForm, useConfirm
    services/      -> configuração do axios
```

## Hooks customizados

- **useFetch** - carrega dados com loading e refresh
- **useSearch** - filtra lista por palavra-chave
- **useForm** - gerencia estado de formulários
- **useConfirm** - dialogs de confirmação (funciona web e mobile)

## API

**Autenticação:**
- `POST /api/auth/login` - faz login, retorna token
- `GET /api/auth/me` - retorna dados do usuário logado

**Posts:**
- `GET /api/posts` - lista todos
- `GET /api/posts/:id` - busca um
- `POST /api/posts` - cria (professor)
- `PUT /api/posts/:id` - edita (professor)
- `DELETE /api/posts/:id` - exclui (professor)

**Professores:**
- `GET /api/professores` - lista
- `POST /api/professores` - cria
- `PUT /api/professores/:id` - edita
- `DELETE /api/professores/:id` - exclui

**Alunos:**
- `GET /api/alunos` - lista
- `POST /api/alunos` - cria
- `PUT /api/alunos/:id` - edita
- `DELETE /api/alunos/:id` - exclui

Todas as rotas (exceto login) precisam do token JWT no header Authorization.

## Segurança

- Senhas são criptografadas com bcrypt
- Autenticação via JWT
- Cada rota verifica se o usuário tem permissão (professor ou aluno)
- Usuário não consegue se excluir
