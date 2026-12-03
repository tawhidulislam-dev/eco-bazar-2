$(document).ready(function () {

  // ===== 1. PRODUCT DATA =====
  // [name, category, image, rating, price, old price, flag ("sale" / "out" / "")]
  var rows = [
    ["Big Potatoes",      "vegetable", "potato.png",      4, 14.99, 0,     ""],
    ["Chinese Cabbage",   "vegetable", "cabbage.png",     4, 14.99, 48.00, ""],
    ["Corn",              "vegetable", "corn.png",        4, 14.99, 20.99, "out"],
    ["Eggplant",          "vegetable", "eggplant.png",    4, 14.99, 0,     ""],
    ["Fresh Cauliflower", "vegetable", "cauliflower.png", 4, 14.99, 0,     ""],
    ["Green Apple",       "fruit",     "apple.png",       4, 14.99, 0,     ""],
    ["Green Capsicum",    "vegetable", "capsicum.png",    4, 14.99, 0,     ""],
    ["Green Chili",       "vegetable", "chili.png",       4, 14.99, 0,     ""],
    ["Green Cucumber",    "vegetable", "cucumber.png",    3, 14.99, 20.99, "sale"],
    ["Green Lettuce",     "vegetable", "lettuce.png",     4, 14.99, 0,     ""],
    ["Ladies Finger",     "vegetable", "ladyfinger.png",  4, 14.99, 0,     ""],
    ["Red Capsicum",      "vegetable", "red-capsicum.png",5, 14.99, 0,     ""],
    ["Red Chili",         "vegetable", "red-chili.png",   4, 14.99, 0,     ""],
    ["Red Tomato",        "vegetable", "tomato.png",      5, 14.99, 0,     ""],
    ["Fresh Mango",       "fruit",     "mango.png",       4, 14.99, 0,     ""]
  ];
  var products = $.map(rows, function (r, i) {
    return { id: r[2], name: r[0], cat: r[1], img: r[2], rating: r[3], price: r[4], old: r[5], flag: r[6] };
  });
  window.PRODUCTS = products;

  // tag gula category onujayi (shop e tag filter er jonno)
  var catTags = {
    vegetable: ["Healthy", "Vegetarian", "Low fat"],
    fruit: ["Healthy", "Fruit", "Vitamins", "Kid foods"]
  };

  var perPage = 12;
  var state = { cat: "all", max: 50, minRating: 0, tags: [], sort: "latest", page: 1 };

  // ===== 2. HELPERS =====
  function stars(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) { s += '<i class="bi bi-star-fill' + (i > n ? " off" : "") + '"></i>'; }
    return s;
  }

  function makeCard(p) {
    var tag = "";
    if (p.flag === "sale") { tag = '<span class="saleTag">Sale 50%</span>'; }
    if (p.flag === "out") { tag = '<span class="saleTag outTag">Out of Stock</span>'; }
    var old = p.old ? "<del>$" + p.old.toFixed(2) + "</del>" : "";
    var dis = p.flag === "out" ? " disabled" : "";
    return '<div class="productCard" data-id="' + p.id + '">' + tag +
      '<div class="cardIcons"><i class="bi bi-heart"></i><i class="bi bi-eye"></i></div>' +
      '<img src="./assets/images/' + p.img + '" alt="' + p.name + '">' +
      '<h6 class="name">' + p.name + '</h6>' +
      '<p class="price">$' + p.price.toFixed(2) + old + '</p>' +
      '<div class="stars">' + stars(p.rating) + '</div>' +
      '<button class="addBtn"' + dis + '><i class="bi bi-bag"></i></button>' +
      '</div>';
  }

  function find(id) { return products.filter(function (p) { return p.id === id; })[0]; }

  // ===== 3. FILTER + SORT + PAGINATION =====
  function getFiltered() {
    var list = products.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) { return false; }
      if (p.price > state.max) { return false; }
      if (p.rating < state.minRating) { return false; }
      if (state.tags.length) {
        var has = false;
        $.each(catTags[p.cat], function (i, t) { if (state.tags.indexOf(t) > -1) { has = true; } });
        if (!has) { return false; }
      }
      return true;
    });
    if (state.sort === "low") { list.sort(function (a, b) { return a.price - b.price; }); }
    if (state.sort === "high") { list.sort(function (a, b) { return b.price - a.price; }); }
    if (state.sort === "rating") { list.sort(function (a, b) { return b.rating - a.rating; }); }
    return list;
  }

  function showProducts() {
    var list = getFiltered();
    var pages = Math.ceil(list.length / perPage) || 1;
    if (state.page > pages) { state.page = 1; }
    var slice = list.slice((state.page - 1) * perPage, state.page * perPage);

    var html = "";
    $.each(slice, function (i, p) { html += makeCard(p); });
    $("#shopGrid").html(html || '<p class="noResult">No products found</p>');
    $("#resultCount").text(list.length);

    var pg = '<button data-p="' + (state.page - 1) + '"' + (state.page === 1 ? " disabled" : "") + '><i class="bi bi-chevron-left"></i></button>';
    for (var i = 1; i <= pages; i++) {
      pg += '<button data-p="' + i + '" class="' + (i === state.page ? "active" : "") + '">' + i + '</button>';
    }
    pg += '<button data-p="' + (state.page + 1) + '"' + (state.page === pages ? " disabled" : "") + '><i class="bi bi-chevron-right"></i></button>';
    $("#pagination").html(pg);
  }
  showProducts();

  $("#pagination").on("click", "button:not(:disabled)", function () {
    state.page = $(this).data("p");
    showProducts();
    $("html, body").animate({ scrollTop: $(".shopSec").offset().top - 20 }, 300);
  });

  // ===== 4. SIDEBAR EVENTS =====
  $("input[name=cat]").change(function () { state.cat = this.value; state.page = 1; showProducts(); });

  $("#priceRange").on("input", function () {
    state.max = +this.value; state.page = 1;
    $("#priceMax").text("$" + this.value);
    showProducts();
  });

  $(".ratingCheck").change(function () {
    var checked = $(".ratingCheck:checked").map(function () { return +this.value; }).get();
    state.minRating = checked.length ? Math.min.apply(null, checked) : 0;
    state.page = 1; showProducts();
  });

  $(".tagBtn").click(function () {
    $(this).toggleClass("active");
    state.tags = $(".tagBtn.active").map(function () { return $(this).text(); }).get();
    state.page = 1; showProducts();
  });

  $("#sortSelect").change(function () { state.sort = this.value; state.page = 1; showProducts(); });

  $(".fTitle").click(function () {
    $(this).toggleClass("closed").next(".fBody").slideToggle(200);
  });

  // ===== 5. CARD ACTIONS =====
  $(document).on("click", ".productCard .addBtn", function () {
    var p = find($(this).closest(".productCard").data("id"));
    Cart.add(p, 1);
    Cart.open();
  });

  $(document).on("click", ".cardIcons .bi-heart, .cardIcons .bi-heart-fill", function () {
    $(this).toggleClass("bi-heart bi-heart-fill liked");
  });

  // ===== 6. QUICK VIEW POPUP =====
  $("body").append('<div class="qvOverlay" id="qvOverlay"><div class="qvBox" id="qvBox"></div></div>');
  var qvQty = 1, qvProduct = null;

  function openQuickView(p) {
    qvProduct = p; qvQty = 1;
    var out = p.flag === "out";
    var oldPrice = p.old || p.price * 2;
    var off = Math.round((1 - p.price / oldPrice) * 100);
    var thumbs = "";
    for (var i = 0; i < 4; i++) {
      thumbs += '<img src="./assets/images/' + p.img + '" class="' + (i === 0 ? "active" : "") + '" alt="">';
    }
    $("#qvBox").html(
      '<button class="qvClose" id="qvClose"><i class="bi bi-x-lg"></i></button>' +
      '<div class="qvThumbs">' + thumbs + '</div>' +
      '<div class="qvMain"><img id="qvImg" src="./assets/images/' + p.img + '" alt="' + p.name + '"></div>' +
      '<div class="qvInfo">' +
        '<h3>' + p.name + '</h3><span class="stockBadge' + (out ? " out" : "") + '">' + (out ? "Out of Stock" : "In Stock") + '</span>' +
        '<div class="qvMeta"><div class="stars">' + stars(p.rating) + '</div>4 Review <span>•</span> SKU: 2,51,594</div>' +
        '<div class="qvPrice"><del>$' + oldPrice.toFixed(2) + '</del>$' + p.price.toFixed(2) + '<span>' + off + '% Off</span></div>' +
        '<p>Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla nibh diam, blandit vel consequat nec, ultrices et ipsum nulla varius magna a consequat pulvinar.</p>' +
        '<div class="qvActions">' +
          '<div class="qty"><button id="qMinus">−</button><span id="qNum">1</span><button id="qPlus">+</button></div>' +
          '<button class="qvAdd" id="qvAdd"' + (out ? " disabled" : "") + '>Add to Cart <i class="bi bi-bag"></i></button>' +
          '<button class="qvHeart" id="qvHeart"><i class="bi bi-heart"></i></button>' +
        '</div>' +
        '<div class="qvFoot"><b>Category:</b> ' + (p.cat === "fruit" ? "Fruits" : "Vegetables") + '<br><b>Tag:</b> ' + catTags[p.cat].join(", ") + '</div>' +
      '</div>'
    );
    $("#qvOverlay").addClass("open");
  }

  $(document).on("click", ".cardIcons .bi-eye", function () {
    openQuickView(find($(this).closest(".productCard").data("id")));
  });
  $(document).on("click", "#qvClose", function () { $("#qvOverlay").removeClass("open"); });
  $("#qvOverlay").click(function (e) { if (e.target === this) { $(this).removeClass("open"); } });
  $(document).on("click", ".qvThumbs img", function () {
    $(".qvThumbs img").removeClass("active"); $(this).addClass("active");
    $("#qvImg").attr("src", this.src);
  });
  $(document).on("click", "#qPlus", function () { qvQty++; $("#qNum").text(qvQty); });
  $(document).on("click", "#qMinus", function () { if (qvQty > 1) { qvQty--; $("#qNum").text(qvQty); } });
  $(document).on("click", "#qvHeart", function () {
    $(this).toggleClass("liked").find("i").toggleClass("bi-heart bi-heart-fill");
  });
  $(document).on("click", "#qvAdd", function () {
    Cart.add(qvProduct, qvQty);
    $("#qvOverlay").removeClass("open");
    Cart.open();
  });

});
