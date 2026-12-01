function createShop(catalog) {
  return { products: cloneProducts(catalog), cart: [] };
}

function searchProducts(state, query) {
  return searchByName(state.products, query);
}

if (typeof module !== "undefined") {
  module.exports = { createShop: createShop, searchProducts: searchProducts };
}
