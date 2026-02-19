# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Autenticação
Todas as rotas protegidas requerem o header:
```
Authorization: Bearer <token>
```

---

## Auth

### Login
- **Método:** `POST`
- **Rota:** `/api/auth/login`
- **Autenticação:** Não
- **Body:**
```json
{
  "email": "email@exemplo.com",
  "password": "senha123"
}
```
- **Resposta:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "Nome",
      "email": "email@exemplo.com",
      "role": "professor|aluno"
    },
    "token": "jwt_token"
  }
}
```

---

### Dados do usuário logado
- **Método:** `GET`
- **Rota:** `/api/auth/me`
- **Autenticação:** Sim (professor ou aluno)

---

## Professores

> **Permissão:** Apenas professores autenticados

### Listar todos os professores
- **Método:** `GET`
- **Rota:** `/api/professores`
- **Autenticação:** Sim (professor)

---

### Buscar professor por ID
- **Método:** `GET`
- **Rota:** `/api/professores/:id`
- **Autenticação:** Sim (professor)

---

### Criar professor
- **Método:** `POST`
- **Rota:** `/api/professores`
- **Autenticação:** Sim (professor)
- **Body:**
```json
{
  "name": "Nome do Professor",
  "email": "professor@email.com",
  "password": "senha123"
}
```
- **Campos obrigatórios:** `name`, `email`, `password`

---

### Editar professor
- **Método:** `PUT`
- **Rota:** `/api/professores/:id`
- **Autenticação:** Sim (professor)
- **Body:** (todos opcionais)
```json
{
  "name": "Novo nome",
  "email": "novoemail@email.com",
  "password": "novasenha"
}
```

---

### Excluir professor
- **Método:** `DELETE`
- **Rota:** `/api/professores/:id`
- **Autenticação:** Sim (professor)

---

## Alunos

> **Permissão:** Apenas alunos autenticados

### Listar todos os alunos
- **Método:** `GET`
- **Rota:** `/api/alunos`
- **Autenticação:** Sim (aluno)

---

### Buscar aluno por ID
- **Método:** `GET`
- **Rota:** `/api/alunos/:id`
- **Autenticação:** Sim (aluno)

---

### Criar aluno
- **Método:** `POST`
- **Rota:** `/api/alunos`
- **Autenticação:** Sim (aluno)
- **Body:**
```json
{
  "name": "Nome do Aluno",
  "email": "aluno@email.com",
  "password": "senha123"
}
```
- **Campos obrigatórios:** `name`, `email`, `password`

---

### Editar aluno
- **Método:** `PUT`
- **Rota:** `/api/alunos/:id`
- **Autenticação:** Sim (aluno)
- **Body:** (todos opcionais)
```json
{
  "name": "Novo nome",
  "email": "novoemail@email.com",
  "password": "novasenha"
}
```

---

### Excluir aluno
- **Método:** `DELETE`
- **Rota:** `/api/alunos/:id`
- **Autenticação:** Sim (aluno)

---

## Posts

### Listar todos os posts
- **Método:** `GET`
- **Rota:** `/api/posts`
- **Autenticação:** Sim (professor ou aluno)
- **Resposta:**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "uuid",
        "title": "Título",
        "author": "Autor",
        "description": "Descrição",
        "createdAt": "2026-02-19T..."
      }
    ]
  }
}
```

---

### Buscar post por ID
- **Método:** `GET`
- **Rota:** `/api/posts/:id`
- **Autenticação:** Sim (professor ou aluno)

---

### Criar post
- **Método:** `POST`
- **Rota:** `/api/posts`
- **Autenticação:** Sim (apenas professor)
- **Body:**
```json
{
  "title": "Título do post",
  "author": "Nome do autor",
  "description": "Descrição breve"
}
```
- **Campos obrigatórios:** `title`, `author`, `description`

---

### Editar post
- **Método:** `PUT`
- **Rota:** `/api/posts/:id`
- **Autenticação:** Sim (apenas professor)
- **Body:** (todos opcionais)
```json
{
  "title": "Novo título",
  "author": "Novo autor",
  "description": "Nova descrição"
}
```

---

### Excluir post
- **Método:** `DELETE`
- **Rota:** `/api/posts/:id`
- **Autenticação:** Sim (apenas professor)
