# Modelo

## Produto

| Campo | Tipo | Nota |
| --- | --- | --- |
| id | texto | Chave estavel. Sem acentos. |
| name | texto | Nome mostrado na caixa. |
| price | numero | Preco unitario em meticais. |
| stock | inteiro | Unidades no armazem, antes do carrinho. |

## Linha do carrinho

| Campo | Tipo |
| --- | --- |
| id | o mesmo do produto |
| name | copia do nome no momento da venda |
| price | copia do preco |
| qty | inteiro positivo |

O preco fica copiado na linha. Mudar o catalogo depois nao reescreve uma venda ja montada.

## Recibo

Cada linha tem `texto` e `valor`. O total e a soma dos valores, arredondada a duas casas. Nao ha imposto neste modelo.
