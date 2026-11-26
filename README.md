# pedrowlrd — Motos Honda, Kawasaki e Yamaha (API + site na porta 3000)

API REST, site e imagens rodando juntos em **http://localhost:3000**.

O arquivo `.env` já vem configurado (veja `dotenv.txt`): banco `PedrowlrdMotos`, usuário `root`, senha `escola`. Ajuste se necessário. A migration cria o banco/tabelas e popula as motos e os usuários de teste. Atenção: `npm start` executa a migration e **recria as tabelas** (apaga os dados anteriores); para rodar apenas o servidor use `node index.js`, e para resetar manualmente use `npm run migrate`.

Login de teste: `pedrowlrd@email.com` / `pedrowlrd123`

## O que está implementado

| Requisito | Onde |
| --- | --- |
| Cadastro de cliente (AV1) | `POST /cliente` |
| Login do cliente (AV1) | `POST /login` (JWT válido por 2h) |
| Perfil do cliente (AV1) | `GET /cliente/perfil` (com token) + `site/perfil.html` |
| Consulta de motos com filtro (AV2) | `GET /produto?busca=&categoria=&preco_min=&preco_max=&ordenacao=&pagina=` (categorias: Honda, Kawasaki e Yamaha) |
| Imagens no servidor (AV3) | `GET /img/<arquivo>` + URLs no banco apontando para `http://localhost:3000/img/` |
| Cadastrar compra (AV3) | `POST /compra` (transação, valida estoque e endereço) + `site/carrinho.html` |
| Consultar compras do usuário (AV3) | `GET /compra` (com token) + seção "Minhas compras" |

## Endpoints rápidos

```bash
# cadastro
curl -X POST http://localhost:3000/cliente -H "Content-Type: application/json" \
  -d '{"nome":"Teste","cpf":"000.000.000-00","celular":"(41)99999-0000","email":"teste@email.com","senha":"123456"}'

# login (copie o token retornado)
curl -X POST http://localhost:3000/login -H "Content-Type: application/json" \
  -d '{"email":"pedrowlrd@email.com","senha":"pedrowlrd123"}'

# perfil
curl http://localhost:3000/cliente/perfil -H "Authorization: Bearer <TOKEN>"

# motos com filtro
curl "http://localhost:3000/produto?busca=ninja&preco_max=40000&ordenacao=menor%20preco&pagina=1"

# imagem
curl -I http://localhost:3000/img/moto-honda-cg160.svg

# compra
curl -X POST http://localhost:3000/compra -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"produtos":[{"id":1,"quantidade":1}],"endereco":{"numero":"10","rua":"Rua A","bairro":"Centro","cidade":"Curitiba","estado":"PR"},"forma_pagamento":"Pix"}'

# compras do usuário
curl http://localhost:3000/compra -H "Authorization: Bearer <TOKEN>"
```

Páginas: `http://localhost:3000/` (vitrine de motos), `/login.html`, `/cadastro.html`, `/perfil.html`, `/carrinho.html`.

## Correções feitas na revisão

- Porta fixa `3000` para API, site e imagens (antes dependia de `API_PORT`).
- Vitrine de motos Honda, Kawasaki e Yamaha com imagens vetoriais servidas por `/img/`.
- Migration com database criado automaticamente e senhas dos usuários de teste em bcrypt.
- Senha nunca retornada nas consultas de cliente; rotas de alteração/exclusão protegidas por token.
- Validações e mensagens de erro (duplicidade, estoque, endereço, paginação) e transação na compra com rollback.
- Token com duração de 2h (antes expirava em 2 minutos).
- Front-end sem `import`/`export`: `api.js`, `carrinho.js` e `pages.js` são carregados como scripts comuns antes do script de cada página; a URL da API acompanha a origem da página.
- Back-end sem módulos próprios: a configuração do banco está diretamente em `index.js` e `migration.js` (sem `db.js`, `require("./db")` ou `module.exports`).
- `cliente.sql` sincronizado com o `migration.js` (mesmos usuários e senhas de teste).
