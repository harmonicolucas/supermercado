# Arquitectura

A caixa esta partida para o calculo poder correr sem browser.

| Pasta | Papel |
| --- | --- |
| `src/dominio/dinheiro.js` | Arredonda a duas casas e escreve meticais. |
| `src/dominio/catalogo.js` | Lista de produtos, copia e pesquisa por nome. |
| `src/dominio/carrinho.js` | Stock disponivel, linhas, total, recibo e alerta de stock baixo. |
| `src/aplicacao/loja.js` | Cria o estado da loja e liga a pesquisa ao catalogo. |
| `web` | Pagina. Carrega os scripts por esta ordem, sem empacotador. |
| `test` | O mesmo calculo, no Node. |
| `docs` | Modelo e casos de uso. |

O stock nao desce no cadastro quando o produto entra no carrinho. O disponivel e `stock - quantidade no carrinho`. Tirar a linha devolve essa quantidade a venda.

O alerta de stock baixo usa o restante, nao o stock original. O limite por omissao e 3.
