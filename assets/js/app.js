$(document).ready(function () {

  // ===== 1. PRODUCT DATA =====
  var products = [
    { name: "Green Apple",       price: 14.99, old: 20.99, cat: "fruit",     img: "apple.png",       sale: true },
    { name: "Surjapur Mango",    price: 14.99, old: 0,     cat: "fruit",     img: "mango.png",       sale: false },
    { name: "Red Tomatoes",      price: 14.99, old: 0,     cat: "vegetable", img: "tomato.png",      sale: false },
    { name: "Fresh Cauliflower", price: 14.99, old: 0,     cat: "vegetable", img: "cauliflower.png", sale: false },
    { name: "Green Lettuce",     price: 14.99, old: 0,     cat: "vegetable", img: "lettuce.png",     sale: false },
    { name: "Eggplant",          price: 14.99, old: 0,     cat: "vegetable", img: "capsicum.png",    sale: false },
    { name: "Green Chili",       price: 14.99, old: 0,     cat: "vegetable", img: "chili.png",       sale: false },
    { name: "Eggplant",          price: 14.99, old: 0,     cat: "vegetable", img: "eggplant.png",    sale: false }
  ];

  var featured = [
    { name: "Green Apple",        price: 14.99, old: 20.99, cat: "fruit",     img: "apple.png",    sale: true },
    { name: "Fresh Indian Malta", price: 20.00, old: 0,     cat: "fruit",     img: "orange.png",   sale: false },
    { name: "Chinese cabbage",    price: 12.00, old: 0,     cat: "vegetable", img: "cabbage.png",  sale: false },
    { name: "Green Lettuce",      price: 9.00,  old: 0,     cat: "vegetable", img: "lettuce.png",  sale: false },
    { name: "Eggplant",           price: 34.00, old: 0,     cat: "vegetable", img: "eggplant.png", sale: false }
  ];

  // ===== 2. ONE PRODUCT CARD (HTML) =====
  function makeCard(p) {
    var tag = p.sale ? '<span class="saleTag">Sale 50%</span>' : "";
    var old = p.old ? "<del>$" + p.old.toFixed(2) + "</del>" : "";
    return '<div class="productCard" data-price="' + p.price + '" data-name="' + p.name + '" data-img="' + p.img + '">' +
      tag +
      '<div class="cardIcons"><i class="bi bi-heart"></i><i class="bi bi-eye"></i></div>' +
      '<img src="./assets/images/' + p.img + '" alt="' + p.name + '">' +
      '<h6 class="name">' + p.name + '</h6>' +
      '<p class="price">$' + p.price.toFixed(2) + old + '</p>' +
      '<div class="stars"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill off"></i></div>' +
      '<button class="addBtn"><i class="bi bi-bag"></i></button>' +
      '</div>';
  }

  // ===== 3. SHOW PRODUCTS ON PAGE =====
  function showProducts(filter) {
    var html = "";
    $.each(products, function (i, p) {
      if (filter === "all" || p.cat === filter) { html += makeCard(p); }
    });
    $("#productGrid").html(html);
  }
  showProducts("all");

  var featuredHtml = "";
  $.each(featured, function (i, p) { featuredHtml += makeCard(p); });
  $("#featuredGrid").html(featuredHtml);

  // ===== 4. TAB FILTER =====
  $(".tabBtn").click(function () {
    $(".tabBtn").removeClass("active");
    $(this).addClass("active");
    showProducts($(this).data("filter"));
  });

  // ===== 5. ADD TO CART (cart.js er Cart use kore) =====
  $(document).on("click", ".addBtn", function () {
    var card = $(this).closest(".productCard");
    Cart.add({
      name: card.data("name"),
      price: parseFloat(card.data("price")),
      img: card.data("img")
    }, 1);
    Cart.open();
  });

  // ===== 6. WISHLIST HEART =====
  $(document).on("click", ".cardIcons .bi-heart, .cardIcons .bi-heart-fill", function () {
    $(this).toggleClass("bi-heart bi-heart-fill liked");
  });

  // ===== 7. HERO SLIDER =====
  var slides = [
    "Fresh &amp; Healthy <br>Organic Food",
    "100% Fresh <br>Farm Vegetables",
    "Best Quality <br>Organic Fruits"
  ];
  var current = 1;
  function showSlide(n) {
    current = (n + slides.length) % slides.length;
    $("#heroTitle").html(slides[current]);
    $(".dot").removeClass("active").eq(current).addClass("active");
  }
  $("#heroNext").click(function () { showSlide(current + 1); });
  $("#heroPrev").click(function () { showSlide(current - 1); });
  $(".dot").click(function () { showSlide($(this).index()); });
  showSlide(0);
  setInterval(function () { showSlide(current + 1); }, 5000);

  // ===== 8. COUNTDOWN TIMER (30 days from now) =====
  var endTime = new Date().getTime() + 30 * 24 * 60 * 60 * 1000;
  function two(n) { return n < 10 ? "0" + n : n; }
  setInterval(function () {
    var diff = endTime - new Date().getTime();
    if (diff < 0) { return; }
    $("#days").text(two(Math.floor(diff / 86400000)));
    $("#hours").text(two(Math.floor(diff / 3600000) % 24));
    $("#mins").text(two(Math.floor(diff / 60000) % 60));
    $("#secs").text(two(Math.floor(diff / 1000) % 60));
  }, 1000);

  // ===== 9. NEWSLETTER FORM =====
  $("#subForm").submit(function (e) {
    e.preventDefault();
    alert("Thanks for subscribing!");
    this.reset();
  });

});
