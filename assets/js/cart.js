// Shared cart: localStorage e save hoy, tai shob page e cart ek thake
var Cart = {
  key: "ecoCart",
  items: [],

  load: function () {
    try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; }
    catch (e) { this.items = []; }
  },
  save: function () {
    localStorage.setItem(this.key, JSON.stringify(this.items));
    this.render();
  },
  add: function (p, qty) {
    qty = qty || 1;
    var found = this.items.filter(function (i) { return i.id === p.name; })[0];
    if (found) { found.qty += qty; }
    else { this.items.push({ id: p.name, name: p.name, price: p.price, img: p.img, qty: qty }); }
    this.save();
  },
  remove: function (id) {
    this.items = this.items.filter(function (i) { return i.id !== id; });
    this.save();
  },
  clear: function () { this.items = []; this.save(); },
  total: function () {
    return this.items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
  },
  open: function () { $("#cartOverlay, #cartDrawer").addClass("open"); },
  close: function () { $("#cartOverlay, #cartDrawer").removeClass("open"); },

  render: function () {
    var html = "";
    $.each(this.items, function (i, p) {
      html += '<div class="drawerItem">' +
        '<img src="./assets/images/' + p.img + '" alt="' + p.name + '">' +
        '<div>' + p.name + '<br><small>' + p.qty + ' kg × <b>$' + p.price.toFixed(2) + '</b></small></div>' +
        '<button class="cartRemove" data-id="' + p.id + '"><i class="bi bi-x-lg"></i></button>' +
        '</div>';
    });
    $("#drawerList").html(html || '<p class="drawerEmpty">Your cart is empty</p>');
    $("#drawerCount").text(this.items.length);
    $("#drawerSummary").text(this.items.length + " Product");
    $("#drawerTotal").text("$" + this.total().toFixed(2));
    $(".cartCount").text(this.items.length);
    $(".cartTotal").text("$" + this.total().toFixed(2));
  }
};

$(function () {
  // drawer html page e inject hocche, tai alada markup lagbe na
  $("body").append(
    '<div class="overlay" id="cartOverlay"></div>' +
    '<aside class="cartDrawer" id="cartDrawer">' +
      '<div class="drawerHead"><span>Shopping Card (<span id="drawerCount">0</span>)</span>' +
      '<button type="button" id="drawerClose"><i class="bi bi-x-lg"></i></button></div>' +
      '<div class="drawerList" id="drawerList"></div>' +
      '<div class="drawerFoot">' +
        '<div class="drawerTotal"><span id="drawerSummary">0 Product</span><b id="drawerTotal">$0.00</b></div>' +
        '<a href="checkout.html" class="drawerBtn green">Checkout</a>' +
        '<a href="checkout.html" class="drawerBtn light">Go To Cart</a>' +
      '</div>' +
    '</aside>'
  );

  Cart.load();
  Cart.render();

  $(document).on("click", ".headerActions .cart", function (e) { e.preventDefault(); Cart.open(); });
  $("#cartOverlay, #drawerClose").click(function () { Cart.close(); });
  $(document).on("click", ".cartRemove", function () { Cart.remove($(this).attr("data-id")); });
});
