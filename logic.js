var CATALOG = [
  { id: "arroz", name: "Arroz 5 kg", price: 420, stock: 20 },
  { id: "oleo", name: "Oleo 1 L", price: 185, stock: 15 },
  { id: "leite", name: "Leite 1 L", price: 75, stock: 30 },
  { id: "pao", name: "Pao", price: 12, stock: 40 },
  { id: "acucar", name: "Acucar 1 kg", price: 70, stock: 18 },
  { id: "feijao", name: "Feijao 1 kg", price: 95, stock: 16 },
  { id: "sal", name: "Sal 500 g", price: 25, stock: 22 },
  { id: "sabao", name: "Sabao em po", price: 110, stock: 12 }
];

function createShop(catalog) {
  return {
    products: (catalog || CATALOG).map(function (p) {
      return { id: p.id, name: p.name, price: p.price, stock: p.stock };
    }),
    cart: []
  };
}

function findProduct(shop, id) {
  for (var i = 0; i < shop.products.length; i++) {
    if (shop.products[i].id === id) return shop.products[i];
  }
  return null;
}

function cartLine(shop, id) {
  for (var i = 0; i < shop.cart.length; i++) {
    if (shop.cart[i].id === id) return shop.cart[i];
  }
  return null;
}

function available(shop, id) {
  var product = findProduct(shop, id);
  if (!product) return 0;
  var line = cartLine(shop, id);
  return product.stock - (line ? line.qty : 0);
}

function addToCart(shop, id, qty) {
  qty = qty || 1;
  var product = findProduct(shop, id);
  if (!product) return { ok: false, error: "Produto inexistente." };
  if (!(qty > 0)) return { ok: false, error: "Quantidade invalida." };
  if (qty > available(shop, id)) return { ok: false, error: "Stock insuficiente." };
  var line = cartLine(shop, id);
  if (line) line.qty += qty;
  else shop.cart.push({ id: id, name: product.name, price: product.price, qty: qty });
  return { ok: true };
}

function removeFromCart(shop, id) {
  var next = [];
  for (var i = 0; i < shop.cart.length; i++) {
    if (shop.cart[i].id !== id) next.push(shop.cart[i]);
  }
  shop.cart = next;
}

function total(shop) {
  var sum = 0;
  for (var i = 0; i < shop.cart.length; i++) {
    sum += shop.cart[i].price * shop.cart[i].qty;
  }
  return Math.round(sum * 100) / 100;
}

function searchProducts(shop, query) {
  var q = String(query || "").trim().toLowerCase();
  if (!q) return shop.products.slice();
  var found = [];
  for (var i = 0; i < shop.products.length; i++) {
    if (shop.products[i].name.toLowerCase().indexOf(q) !== -1) found.push(shop.products[i]);
  }
  return found;
}

function meticais(value) {
  var negative = value < 0;
  var fixed = (Math.round(Math.abs(value) * 100) / 100).toFixed(2);
  var parts = fixed.split(".");
  var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (negative ? "-" : "") + whole + "," + parts[1] + " MT";
}

if (typeof module !== "undefined") {
  module.exports = {
    CATALOG: CATALOG,
    createShop: createShop,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    available: available,
    total: total,
    searchProducts: searchProducts,
    meticais: meticais
  };
}
