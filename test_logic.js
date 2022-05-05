var shopLib = require("./logic.js");

function assert(cond, message) {
  if (!cond) {
    console.error("FAIL", message);
    process.exitCode = 1;
  }
}

var shop = shopLib.createShop();
assert(shopLib.addToCart(shop, "leite", 2).ok, "add leite");
assert(shopLib.total(shop) === 150, "total leite");
assert(shopLib.addToCart(shop, "leite", 100).ok === false, "stock");
assert(shopLib.available(shop, "leite") === 28, "available");
shopLib.removeFromCart(shop, "leite");
assert(shopLib.total(shop) === 0, "empty");
assert(shopLib.searchProducts(shop, "pao").length === 1, "search");
assert(shopLib.meticais(1250) === "1 250,00 MT", "money");

if (!process.exitCode) console.log("supermercado ok");
