# Pastelaria PDV

PDV mobile-first para uma pastelaria de balcão real: pedidos, montagem do pastel, fila da cozinha, caixa, estoque e comprovante para impressora térmica pequena.

> Projeto em desenvolvimento. A demonstração pública usa apenas dados fictícios. Nenhum dado real da loja ou da família é publicado aqui.

## O problema

Quem atende no balcão trabalha com o celular na mão e precisa registrar o pedido rápido, sem errar a montagem do pastel. O pastel normal tem receita padrão e permite trocas limitadas; o especial é maior e o cliente escolhe 5 ingredientes. Depois de finalizar, a cozinha precisa enxergar o pedido na fila e o caixa precisa fechar o dia sem retrabalho.

## Escopo

Uso real, primeiro pela equipe da loja:

1. Cardápio com categorias, preços e disponibilidade
2. Montagem do pastel normal e do especial de 5 ingredientes
3. Pedido de balcão com adicionais, retiradas e observações
4. Comprovante do pedido para impressora térmica pequena
5. Fila da cozinha: novos, em preparo, prontos e entregues
6. Caixa do dia e fechamento simples
7. Estoque com alerta de item acabando
8. Relatórios de vendas, horários de pico e formas de pagamento

Fases seguintes, depois do uso interno validado: integração com maquininhas de pagamento, Pix com valor exato, cardápio digital para o cliente e resumo do dia com IA aplicada.

## Stack

- React, TypeScript e Next.js
- Tailwind CSS
- API própria com rotas tipadas, começando por `GET /api/cardapio`
- PostgreSQL/Supabase nas próximas fatias
- Deploy em Vercel

## Estado atual

- [ ] Base mobile-first com navegação Pedido / Cozinha / Caixa
- [ ] `GET /api/cardapio` tipado consumido pela primeira tela
- [ ] Catálogo e montagem do especial (contador de 5 ingredientes)
- [ ] Carrinho e finalização do pedido
- [ ] Comprovante e fila da cozinha
- [ ] Caixa, estoque e relatórios
- [ ] Demo pública com dados fictícios

## Como rodar

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000 no navegador.

## Como este projeto é construído

Em fatias pequenas, cada uma publicada e explicável. IA entra como ferramenta de desenvolvimento, com revisão e teste do que entra no código — e, nas fases seguintes, como recurso do produto quando fizer sentido para a operação.
