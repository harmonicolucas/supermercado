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

function cloneProducts(list) {
  return (list || CATALOG).map(function (product) {
    return { id: product.id, name: product.name, price: product.price, stock: product.stock };
  });
}

function findProduct(products, id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) return products[i];
  }
  return null;
}

function searchByName(products, query) {
  var q = String(query || "").trim().toLowerCase();
  if (!q) return products.slice();
  var found = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].name.toLowerCase().indexOf(q) !== -1) found.push(products[i]);
  }
  return found;
}

if (typeof module !== "undefined") {
  module.exports = {
    CATALOG: CATALOG,
    cloneProducts: cloneProducts,
    findProduct: findProduct,
    searchByName: searchByName
  };
}
