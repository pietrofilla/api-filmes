#  API de Filmes

API REST desenvolvida com Node.js, Express e Prisma utilizando SQLite.

##  Funcionalidades

* CRUD completo de filmes
* Filtros por gênero, título e ano
* Ordenação por campos
* Paginação de resultados
* Validações de dados

## Tecnologias

* Node.js
* Express
* Prisma ORM
* SQLite

## Instalação

```bash
git clone https://github.com/pietrofilla/api-filmes
cd api-filmes
npm install
npx prisma migrate dev
npm run dev
```

##  Rotas

### Criar filme

POST /movies

```json
{
  "title": "Matrix",
  "genre": "Ficção Científica",
  "year": 1999,
  "rating": 9
}
```

### Listar filmes

GET /movies

Filtros:

* /movies?genre=Ficção Científica 
* /movies?title=matrix
* /movies?page=2&limit=10
* /movies?sort=year

### Atualizar filme

PUT /movies/:id

## Collection do Postman

A collection com todas as rotas da API está disponível em:

docs/api-filmes-collection.json

Para utilizar:

Abra o Postman
Clique em "Import"
Selecione o arquivo JSON
Teste todas as rotas da API


## Diferenciais

* Filtro por título (busca parcial)
* Paginação e ordenação combinadas
