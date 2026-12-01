var dinheiro = require("../src/dominio/dinheiro.js");
var catalogo = require("../src/dominio/catalogo.js");
var carrinho = require("../src/dominio/carrinho.js");

function assert(cond, message) {
  if (!cond) {
    console.error("FAIL", message);
    process.exitCode = 1;
  }
}

function shop() {
  return { products: catalogo.cloneProducts(), cart: [] };
}

var state = shop();
assert(carrinho.addToCart(state, "leite", 2).ok, "add leite");
assert(carrinho.total(state) === 150, "total leite");
assert(carrinho.addToCart(state, "leite", 100).ok === false, "stock");
assert(carrinho.available(state, "leite") === 28, "available");
assert(carrinho.linhasRecibo(state)[0].valor === 150, "recibo");
carrinho.removeFromCart(state, "leite");
assert(carrinho.total(state) === 0, "empty");
assert(catalogo.searchByName(state.products, "pao").length === 1, "search");
assert(dinheiro.meticais(1250) === "1 250,00 MT", "money");
assert(carrinho.stockBaixo(state, 3).some(function (item) { return item.id === "sabao"; }) === false, "sabao acima");
state.products[7].stock = 2;
assert(carrinho.stockBaixo(state, 3).some(function (item) { return item.id === "sabao"; }), "sabao baixo");

if (!process.exitCode) console.log("supermercado ok");
