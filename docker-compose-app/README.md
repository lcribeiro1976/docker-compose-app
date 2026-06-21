# docker-compose-app

Aplicação composta por três contêineres Docker interconectados via Docker Compose, simulando um ambiente real com múltiplos serviços.

## Serviços e portas

| Serviço | Tecnologia | Porta |
|---|---|---|
| Frontend | Nginx + HTML | 80 |
| Backend | Node.js + Express | 3000 |
| Banco de dados | PostgreSQL | 5432 |

## Funcionalidades

- Cadastrar produtos (nome, preço, quantidade)
- Listar todos os produtos
- Excluir produtos

## Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado

## Como executar

Na raiz do projeto, execute:

```bash
docker compose up 
```

A aplicação sobe os três contêineres automaticamente.

## Como testar

Acesse no navegador:

```
http://localhost
```

Para testar a API diretamente:

```bash
# Listar produtos
curl http://localhost:3000/produtos

# Cadastrar produto
curl -X POST http://localhost:3000/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome": "Notebook", "preco": 2500.00, "quantidade": 5}'
```

## Como parar

```bash
docker compose down
```

Para parar e remover os dados do banco:

```bash
docker compose down -v
```

## Estrutura do projeto

```
docker-compose-app/
├── backend/
│   ├── index.js        # API REST Node.js
│   ├── package.json    # Dependências do backend
│   └── Dockerfile      # Imagem do backend
├── frontend/
│   ├── index.html      # Interface web
│   └── Dockerfile      # Imagem do frontend (Nginx)
├── docker-compose.yml  # Orquestração dos serviços
└── README.md           # Documentação
```
