function findInState(state, id) {
  for (var i = 0; i < state.products.length; i++) {
    if (state.products[i].id === id) return state.products[i];
  }
  return null;
}

function cartLine(state, id) {
  for (var i = 0; i < state.cart.length; i++) {
    if (state.cart[i].id === id) return state.cart[i];
  }
  return null;
}

function available(state, id) {
  var product = findInState(state, id);
  if (!product) return 0;
  var line = cartLine(state, id);
  return product.stock - (line ? line.qty : 0);
}

function addToCart(state, id, qty) {
  qty = qty || 1;
  var product = findInState(state, id);
  if (!product) return { ok: false, error: "Produto inexistente." };
  if (!(qty > 0)) return { ok: false, error: "Quantidade invalida." };
  if (qty > available(state, id)) return { ok: false, error: "Stock insuficiente." };
  var line = cartLine(state, id);
  if (line) line.qty += qty;
  else state.cart.push({ id: id, name: product.name, price: product.price, qty: qty });
  return { ok: true };
}

function removeFromCart(state, id) {
  var next = [];
  for (var i = 0; i < state.cart.length; i++) {
    if (state.cart[i].id !== id) next.push(state.cart[i]);
  }
  state.cart = next;
}

function total(state) {
  var sum = 0;
  for (var i = 0; i < state.cart.length; i++) {
    sum += state.cart[i].price * state.cart[i].qty;
  }
  return Math.round(sum * 100) / 100;
}

function stockBaixo(state, limite) {
  var found = [];
  var tecto = limite === undefined ? 3 : limite;
  for (var i = 0; i < state.products.length; i++) {
    var product = state.products[i];
    var left = available(state, product.id);
    if (left <= tecto) found.push({ id: product.id, name: product.name, restante: left });
  }
  return found;
}

function linhasRecibo(state) {
  var lines = [];
  for (var i = 0; i < state.cart.length; i++) {
    var line = state.cart[i];
    lines.push({
      id: line.id,
      texto: line.qty + " x " + line.name,
      valor: Math.round(line.price * line.qty * 100) / 100
    });
  }
  return lines;
}

if (typeof module !== "undefined") {
  module.exports = {
    available: available,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    total: total,
    stockBaixo: stockBaixo,
    linhasRecibo: linhasRecibo
  };
}
