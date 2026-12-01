var shop = createShop(CATALOG);
var message = document.getElementById("message");

function render() {
  var products = document.getElementById("products");
  products.textContent = "";
  searchProducts(shop, document.getElementById("q").value).forEach(function (product) {
    var item = document.createElement("li");
    var name = document.createElement("span");
    name.textContent = product.name + " · " + meticais(product.price);
    var stock = document.createElement("small");
    stock.textContent = "Disponivel: " + available(shop, product.id);
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = "Adicionar";
    button.disabled = available(shop, product.id) < 1;
    button.addEventListener("click", function () {
      var result = addToCart(shop, product.id, 1);
      message.textContent = result.ok ? "" : result.error;
      render();
    });
    item.append(name, stock, button);
    products.appendChild(item);
  });

  var cart = document.getElementById("cart");
  cart.textContent = "";
  if (shop.cart.length === 0) {
    var empty = document.createElement("li");
    empty.textContent = "O carrinho esta vazio.";
    cart.appendChild(empty);
  }
  shop.cart.forEach(function (line) {
    var item = document.createElement("li");
    item.textContent = line.qty + " x " + line.name + " · " + meticais(line.price * line.qty);
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = "Tirar";
    button.addEventListener("click", function () {
      removeFromCart(shop, line.id);
      message.textContent = "";
      render();
    });
    item.appendChild(button);
    cart.appendChild(item);
  });
  document.getElementById("total").textContent = "Total: " + meticais(total(shop));

  var low = document.getElementById("low");
  low.textContent = "";
  var alerts = stockBaixo(shop, 3);
  if (alerts.length === 0) {
    var none = document.createElement("li");
    none.textContent = "Nenhum produto no limite.";
    low.appendChild(none);
  }
  alerts.forEach(function (item) {
    var row = document.createElement("li");
    row.textContent = item.name + ": " + item.restante + " restante(s)";
    low.appendChild(row);
  });
}

document.getElementById("q").addEventListener("input", render);
render();
