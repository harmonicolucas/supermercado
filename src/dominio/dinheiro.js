function roundMoney(value) {
  return Math.round(Number(value) * 100) / 100;
}

function meticais(value) {
  var negative = value < 0;
  var fixed = roundMoney(Math.abs(value)).toFixed(2);
  var parts = fixed.split(".");
  var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (negative ? "-" : "") + whole + "," + parts[1] + " MT";
}

if (typeof module !== "undefined") {
  module.exports = { roundMoney: roundMoney, meticais: meticais };
}
