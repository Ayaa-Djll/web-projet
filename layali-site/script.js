$(function () {
  var STORAGE_CART = "layali_cart_v1";
  var STORAGE_FAV = "layali_fav_v1";
  var STORAGE_PROMO = "layali_promo_v1";
  var STORAGE_USER = "layali_user_v1";

  var COLLECTIONS = [
    { id: 1, name: "Special Occasions Collection", tileImg: "img/oca (1).png", alt: "Amber perfume bottle on wood" },
    { id: 2, name: "Spring Bloom Collection", tileImg: "img/ph2.png", alt: "Perfume bottle among daisies" },
    { id: 3, name: "Midnight Elegance Collection", tileImg: "img/ph3.png", alt: "Black and gold perfume bottle with black rose" },
    { id: 4, name: "Limited Edition Treasures", tileImg: "img/ph4.png", alt: "Red perfume bottle on golden sand dunes" },
    { id: 5, name: "Musk Essence Collection", tileImg: "img/ph5.png", alt: "Three perfume bottles in gift box" },
    { id: 6, name: "Summer Escape Collection", tileImg: "img/ph6.png", alt: "Perfume bottle on sand next to driftwood" }
  ];

  var PRODUCTS = [
    { id: "p1", name: "Luxurious Elixir Rough", price: 220, size: "100ml", img: "img/oca.png", colId: 1, bestSeller: true },
   
    { id: "p3", name: "Luxurious Elixir", price: 250, size: "100ml", img: "img/oca (3).png", colId: 1, bestSeller: true },
    { id: "p4", name: "The Golden Legacy", price: 160, size: "100ml", img: "img/rouge (1).jpeg", colId: 4, bestSeller: true },
    { id: "p5", name: "Amber Oud Reserve", price: 240, size: "100ml", img: "img/oca (2).png", colId: 1, bestSeller: true },
   

    { id: "c1-1", name: "Luban Royal Extrait", price: 220, size: "100ml", img: "img/ocas4.jpeg", colId: 1 },
    { id: "c1-2", name: "Velour Golden Mist", price: 250, size: "100ml", img: "img/perfum lasfer.png", colId: 1 },
    { id: "c1-3", name: "Madawi Gold Edition", price: 260, size: "100ml", img: "img/perfum hajra.png", colId: 1 },
    { id: "c1-4", name: "Silk Pearl Parfum", price: 210, size: "100ml", img: "img/ocas3.jpeg", colId: 1 },
    { id: "c1-5", name: "Oud Wood Duo", price: 290, size: "100ml", img: "img/ocass 1.jpeg", colId: 1 },
    { id: "c1-6", name: "Amethyst Crown Elixir", price: 245, size: "100ml", img: "img/oca (1).png", colId: 1 },
    { id: "c1-7", name: "Ribbon Bouquet EDP", price: 195, size: "100ml", img: "img/ocas2.jpeg", colId: 1 },
    

    { id: "c2-1", name: "Jasmine Blanc EDP", price: 175, size: "100ml", img: "img/floral (1).jpeg", colId: 2 },
    { id: "c2-2", name: "Meadow Daisy Eau", price: 165, size: "100ml", img: "img/floral (2).jpeg", colId: 2 },
    { id: "c2-3", name: "Sunlit Lily Elixir", price: 185, size: "100ml", img: "img/floral (3).jpeg", colId: 2 },
    { id: "c2-4", name: "Golden Water Blossom", price: 170, size: "100ml", img: "img/floral (4).jpeg", colId: 2 },
    { id: "c2-5", name: "Sadeka Petal Mist", price: 190, size: "100ml", img: "img/floral (5).jpeg", colId: 2 },
    { id: "c2-6", name: "Rose Petals Scandal", price: 180, size: "100ml", img: "img/floral.png", colId: 2 },

    

    { id: "c4-1", name: "Adam Ruby Reserve", price: 310, size: "100ml", img: "img/ph4.png", colId: 4 },
    { id: "c4-2", name: "Crimson Berry Extrait", price: 295, size: "100ml", img: "img/rouge (2).jpeg", colId: 4 },
    { id: "c4-3", name: "Rouge Elegance EDP", price: 285, size: "100ml", img: "img/rouge 3.jpeg", colId: 4 },
    
    { id: "c5-1", name: "Trio Musk Gift Coffret", price: 235, size: "3x30ml", img: "img/ph5.png", colId: 5 },
    { id: "c5-2", name: "Shamama & Neel Attar", price: 150, size: "2x12ml", img: "img/misk (1).png", colId: 5 },
    { id: "c5-3", name: "Oud Leather Oil", price: 145, size: "15ml", img: "img/misk (2).png", colId: 5 },
    { id: "c5-4", name: "Royal Musk Sextet", price: 215, size: "6x10ml", img: "img/misk (3).png", colId: 5 },
    { id: "c5-5", name: "Golden Attar Duo", price: 140, size: "2x15ml", img: "img/misk (4).png", colId: 5 },
    { id: "c5-6", name: "Imperial Oud Oil", price: 165, size: "15ml", img: "img/misk.png", colId: 5 },

   
  ];

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function getCart() {
    var cart = readJSON(STORAGE_CART, null);
    if (!Array.isArray(cart)) {
      cart = [
        { id: "p1", qty: 1 },
        { id: "p3", qty: 2 }
      ];
      writeJSON(STORAGE_CART, cart);
    }
    return cart;
  }

  function saveCart(cart) {
    writeJSON(STORAGE_CART, cart);
    updateHeaderBadges();
  }

  function getFavorites() {
    var favs = readJSON(STORAGE_FAV, null);
    if (!Array.isArray(favs)) {
      favs = [];
      writeJSON(STORAGE_FAV, favs);
    }
    return favs;
  }

  function saveFavorites(favs) {
    writeJSON(STORAGE_FAV, favs);
    updateHeaderBadges();
  }

  function findProduct(id) {
    return PRODUCTS.find(function (p) { return p.id === id; }) || PRODUCTS[0];
  }

  function formatMoney(num) {
    return "$ " + Number(num || 0).toFixed(2);
  }

  function showToast(text) {
    var $toast = $("#toast");
    if (!$toast.length) return;
    $toast.text(text).addClass("show");
    clearTimeout(window._layaliToastTimer);
    window._layaliToastTimer = setTimeout(function () {
      $toast.removeClass("show");
    }, 2400);
  }

  function updateHeaderBadges() {
    var totalQty = getCart().reduce(function (sum, item) {
      return sum + (Number(item.qty) || 0);
    }, 0);
    var favCount = getFavorites().length;

    var $count = $("#count");
    if ($count.length) {
      $count.text(totalQty).toggleClass("show", totalQty > 0);
    }
    var $wishCount = $("#wishCount");
    if ($wishCount.length) {
      $wishCount.text(favCount).toggleClass("show", favCount > 0);
    }
    $(".wish").toggleClass("liked", favCount > 0);
  }

  // ---------- Header & Mobile Nav ----------
  var $header = $("#header");
  var $nav = $("#nav");
  var $burger = $("#burger");

  $(window).on("scroll", function () {
    $header.toggleClass("scrolled", $(this).scrollTop() > 30);
  }).trigger("scroll");

  $burger.on("click", function () {
    var isOpen = $nav.toggleClass("open").hasClass("open");
    $burger.attr("aria-expanded", isOpen);
  });

  $nav.find("a").on("click", function () {
    $nav.removeClass("open");
    $burger.attr("aria-expanded", false);
  });

  // ---------- Search Overlay ----------
  var $searchBar = $("#searchBar");
  var $searchInput = $("#globalSearchInput");
  var $searchResults = $("#searchResults");

  $("#searchToggle").on("click", function () {
    var opening = !$searchBar.hasClass("open");
    $searchBar.toggleClass("open", opening).attr("aria-hidden", !opening);
    if (opening) {
      $searchInput.val("").focus();
      renderSearchResults("");
    }
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $searchBar.hasClass("open")) {
      $searchBar.removeClass("open").attr("aria-hidden", "true");
    }
  });

  function renderSearchResults(query) {
    var q = (query || "").trim().toLowerCase();
    if (!q) {
      $searchResults.html("");
      return;
    }
    var matches = PRODUCTS.filter(function (p) {
      var col = COLLECTIONS.find(function (c) { return c.id === p.colId; });
      return p.name.toLowerCase().indexOf(q) !== -1 ||
        (col && col.name.toLowerCase().indexOf(q) !== -1);
    }).slice(0, 6);

    if (!matches.length) {
      $searchResults.html('<div class="search-result-item"><span>No fragrances found matching "' + $("<div>").text(query).html() + '"</span></div>');
      return;
    }

    var html = matches.map(function (p) {
      var col = COLLECTIONS.find(function (c) { return c.id === p.colId; });
      return (
        '<a href="collection.html?col=' + p.colId + '" class="search-result-item">' +
          '<div class="search-result-left">' +
            '<img src="' + p.img + '" alt="' + p.name + '">' +
            '<div class="search-result-meta">' +
              '<strong>' + p.name + '</strong>' +
              '<small>' + (col ? col.name : "") + ' • ' + p.size + '</small>' +
            '</div>' +
          '</div>' +
          '<span class="search-result-price">' + formatMoney(p.price) + '</span>' +
        '</a>'
      );
    }).join("");
    $searchResults.html(html);
  }

  $searchInput.on("input", function () {
    renderSearchResults($(this).val());
  });

  // ---------- Add to Cart & Toggle Favorite ----------
  function addToCart(productId, qty) {
    var inc = Number(qty) || 1;
    var cart = getCart();
    var existing = cart.find(function (item) { return item.id === productId; });
    if (existing) {
      existing.qty += inc;
    } else {
      cart.push({ id: productId, qty: inc });
    }
    saveCart(cart);
    var prod = findProduct(productId);
    showToast("Added " + prod.name + " to cart");
  }

  function toggleFavorite(productId) {
    var favs = getFavorites();
    var idx = favs.indexOf(productId);
    var prod = findProduct(productId);
    var liked;
    if (idx !== -1) {
      favs.splice(idx, 1);
      liked = false;
      showToast("Removed " + prod.name + " from favorites");
    } else {
      favs.push(productId);
      liked = true;
      showToast("Saved " + prod.name + " to favorites");
    }
    saveFavorites(favs);
    return liked;
  }

  // ---------- Home Page Rendering & Slider ----------
  if ($("body").hasClass("page-home")) {
    var favs = getFavorites();
    var bestSellers = PRODUCTS.filter(function (p) { return p.bestSeller; });

    var sliderHtml = bestSellers.map(function (p) {
      var isLiked = favs.indexOf(p.id) !== -1;
      return (
        '<article class="card" data-id="' + p.id + '">' +
          '<div class="card-img">' +
            '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
            '<button type="button" class="heart ' + (isLiked ? "liked" : "") + '" aria-label="Toggle wishlist for ' + p.name + '" aria-pressed="' + isLiked + '">' +
              '<svg viewBox="0 0 24 24"><path d="M12 20.5S3 15 3 8.8C3 5.9 5.2 4 7.6 4c1.8 0 3.4 1 4.4 2.6C13 5 14.6 4 16.4 4 18.8 4 21 5.9 21 8.8 21 15 12 20.5 12 20.5z"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="card-info">' +
            '<h3>' + p.name + '</h3>' +
            '<p><span class="prix">' + formatMoney(p.price) + '</span><span class="size">' + p.size + '</span></p>' +
          '</div>' +
        '</article>'
      );
    }).join("");
    $("#track").html(sliderHtml);

    // Collections grid on Home: clicking each collection goes to collection.html?col=1..6
    var colsHtml = COLLECTIONS.map(function (c) {
      return (
        '<a href="collection.html?col=' + c.id + '" class="tile">' +
          '<img src="' + c.tileImg + '" alt="' + c.alt + '" loading="lazy">' +
          '<span>' + c.name + '</span>' +
        '</a>'
      );
    }).join("");
    $("#homeCollectionsGrid").html(colsHtml);

    // Heart click on best seller cards
    $("#track").on("click", ".heart", function (e) {
      e.stopPropagation();
      var $btn = $(this);
      var pid = $btn.closest(".card").data("id");
      var liked = toggleFavorite(pid);
      $btn.toggleClass("liked", liked).attr("aria-pressed", liked);
    });

    // Clicking a best seller card adds to cart
    $("#track").on("click", ".card", function () {
      var pid = $(this).data("id");
      addToCart(pid, 1);
    });

    // Slider arrows
    var $track = $("#track"), $prev = $("#prev"), $next = $("#next");
    function step() {
      var $c = $track.children().first();
      return $c.length ? $c.outerWidth(true) : 240;
    }
    function updateArrows() {
      var el = $track[0];
      if (!el) return;
      $prev.prop("disabled", el.scrollLeft <= 2);
      $next.prop("disabled", el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    }
    $prev.on("click", function () { $track.animate({ scrollLeft: "-=" + step() }, 350); });
    $next.on("click", function () { $track.animate({ scrollLeft: "+=" + step() }, 350); });
    $track.on("scroll", updateArrows);
    $(window).on("resize", updateArrows);
    updateArrows();

    // Active nav highlight on scroll
    var $sections = $("#home, #welcome, #about, #products, #collections, #services");
    $(window).on("scroll", function () {
      var y = $(this).scrollTop() + 220;
      var current = "#home";
      $sections.each(function () {
        if ($(this).length && y >= $(this).offset().top) {
          current = "#" + this.id;
        }
      });
      if (current === "#welcome") current = "#home";
      $nav.find("a[href^='#']").removeClass("active").filter('[href="' + current + '"]').addClass("active");
    });

    // Hero video
    var video = document.getElementById("heroVideo");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (video && !reduce) {
      $(video).on("canplay", function () {
        var playPromise = video.play();
        if (playPromise && playPromise.then) {
          playPromise.then(function () {
            $(video).addClass("ready");
            $(".hero").addClass("has-video");
            $(".hero-shade").addClass("on");
          }).catch(function () {});
        }
      });
    }
  }

  // ---------- Collection Page Rendering (?view=all or ?col=1..6) ----------
  if ($("body").hasClass("page-collection")) {
    var params = new URLSearchParams(window.location.search);
    var colParam = params.get("col");
    var viewParam = params.get("view");

    var activeColId = null;
    if (colParam && viewParam !== "all") {
      var parsed = parseInt(colParam, 10);
      if (COLLECTIONS.some(function (c) { return c.id === parsed; })) {
        activeColId = parsed;
      }
    }

    // Render top filter tabs
    var tabsHtml = '<a href="collection.html?view=all" class="col-tab ' + (activeColId === null ? "active" : "") + '">All Collections</a>';
    tabsHtml += COLLECTIONS.map(function (c) {
      return '<a href="collection.html?col=' + c.id + '" class="col-tab ' + (activeColId === c.id ? "active" : "") + '">' + c.name + '</a>';
    }).join("");
    $("#collectionTabs").html(tabsHtml);

    var targetCollections = activeColId === null
      ? COLLECTIONS
      : COLLECTIONS.filter(function (c) { return c.id === activeColId; });

    var favsNow = getFavorites();
    var blocksHtml = targetCollections.map(function (col) {
      var items = PRODUCTS.filter(function (p) { return p.colId === col.id; });
      if (!items.length) {
        items = PRODUCTS.slice(0, 4);
      }
      var cardsHtml = items.map(function (p) {
        var isLiked = favsNow.indexOf(p.id) !== -1;
        return (
          '<article class="silk-card" data-id="' + p.id + '">' +
            '<div class="silk-card-img">' +
              '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
              '<button type="button" class="silk-heart ' + (isLiked ? "liked" : "") + '" aria-label="Favorite ' + p.name + '">' +
                '<svg viewBox="0 0 24 24"><path d="M12 20.5S3 15 3 8.8C3 5.9 5.2 4 7.6 4c1.8 0 3.4 1 4.4 2.6C13 5 14.6 4 16.4 4 18.8 4 21 5.9 21 8.8 21 15 12 20.5 12 20.5z"/></svg>' +
              '</button>' +
            '</div>' +
            '<div class="silk-card-meta">' +
              '<div>' +
                '<h3 class="silk-card-title">' + p.name + '</h3>' +
                '<span class="silk-card-price">' + formatMoney(p.price) + '</span>' +
              '</div>' +
              '<button type="button" class="silk-cart-btn" aria-label="Add ' + p.name + ' to cart">' +
                '<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M2 3h3l2.2 11.2a1 1 0 001 .8h9.6a1 1 0 001-.8L21 7H6"/></svg>' +
              '</button>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      return (
        '<section class="collection-block" id="collection-' + col.id + '">' +
          '<div class="collection-pill-wrap">' +
            '<span class="collection-pill">' + col.name + '</span>' +
          '</div>' +
          '<div class="products-4-grid">' + cardsHtml + '</div>' +
        '</section>'
      );
    }).join("");

    $("#collectionsContainer").html(blocksHtml);

    $("#collectionsContainer").on("click", ".silk-heart", function () {
      var $btn = $(this);
      var pid = $btn.closest(".silk-card").data("id");
      var liked = toggleFavorite(pid);
      $btn.toggleClass("liked", liked);
    });

    $("#collectionsContainer").on("click", ".silk-cart-btn", function () {
      var pid = $(this).closest(".silk-card").data("id");
      addToCart(pid, 1);
    });
  }

  // ---------- Cart Page Logic ----------
  if ($("body").hasClass("page-cart")) {
    var promoCodeApplied = readJSON(STORAGE_PROMO, "");

    function computeTotals() {
      var cart = getCart();
      var totalQty = 0;
      var subtotal = 0;
      cart.forEach(function (item) {
        var prod = findProduct(item.id);
        var q = Number(item.qty) || 0;
        totalQty += q;
        subtotal += prod.price * q;
      });
      var discount = promoCodeApplied === "LAYALI10" ? subtotal * 0.1 : 0;
      var total = Math.max(0, subtotal - discount);
      return { totalQty: totalQty, subtotal: subtotal, discount: discount, total: total };
    }

    function renderCart() {
      var cart = getCart();
      var totals = computeTotals();
      $("#cartItemCountLabel").text(totals.totalQty + (totals.totalQty === 1 ? " item in your cart" : " items in your cart"));

      if (!cart.length) {
        $("#cartItemsList").html(
          '<div class="empty-state">' +
            '<p>Your shopping cart is currently empty.</p>' +
            '<a href="collection.html?view=all" class="btn-checkout" style="max-width:220px;margin:18px auto 0;">Explore Collections</a>' +
          '</div>'
        );
      } else {
        var rowsHtml = cart.map(function (item) {
          var prod = findProduct(item.id);
          var lineTotal = prod.price * item.qty;
          return (
            '<div class="cart-item-card" data-id="' + item.id + '">' +
              '<img src="' + prod.img + '" alt="' + prod.name + '" class="cart-item-img">' +
              '<div class="cart-item-body">' +
                '<div class="cart-item-top">' +
                  '<h3 class="cart-item-title">' + prod.name + '</h3>' +
                  '<span class="cart-item-line-price">' + formatMoney(lineTotal) + '</span>' +
                '</div>' +
                '<p class="cart-item-size">' + prod.size + '</p>' +
                '<p class="cart-item-unit">' + formatMoney(prod.price) + '</p>' +
                '<div class="cart-item-actions">' +
                  '<div class="qty-stepper">' +
                    '<button type="button" class="qty-btn dec-qty" aria-label="Decrease quantity">−</button>' +
                    '<span class="qty-val">' + item.qty + '</span>' +
                    '<button type="button" class="qty-btn inc-qty" aria-label="Increase quantity">+</button>' +
                  '</div>' +
                  '<button type="button" class="remove-btn">Remove</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join("");
        $("#cartItemsList").html(rowsHtml);
      }

      $("#summarySubtotal").text(formatMoney(totals.subtotal));
      $("#summaryDelivery").text("Free");
      if (totals.discount > 0) {
        $("#discountRow").show();
        $("#summaryDiscount").text("- " + formatMoney(totals.discount));
      } else {
        $("#discountRow").hide();
      }
      $("#summaryTotal").text(formatMoney(totals.total));
    }

    $("#cartItemsList").on("click", ".inc-qty", function () {
      var id = $(this).closest(".cart-item-card").data("id");
      var cart = getCart();
      var item = cart.find(function (x) { return x.id === id; });
      if (item) {
        item.qty += 1;
        saveCart(cart);
        renderCart();
      }
    });

    $("#cartItemsList").on("click", ".dec-qty", function () {
      var id = $(this).closest(".cart-item-card").data("id");
      var cart = getCart();
      var item = cart.find(function (x) { return x.id === id; });
      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          cart = cart.filter(function (x) { return x.id !== id; });
        }
        saveCart(cart);
        renderCart();
      }
    });

    $("#cartItemsList").on("click", ".remove-btn", function () {
      var id = $(this).closest(".cart-item-card").data("id");
      var cart = getCart().filter(function (x) { return x.id !== id; });
      saveCart(cart);
      renderCart();
      showToast("Item removed from cart");
    });

    $("#promoForm").on("submit", function (e) {
      e.preventDefault();
      var code = ($("#promoInput").val() || "").trim().toUpperCase();
      if (code === "LAYALI10") {
        promoCodeApplied = "LAYALI10";
        writeJSON(STORAGE_PROMO, promoCodeApplied);
        $("#promoMsg").text("10% promo code LAYALI10 applied.");
        renderCart();
      } else {
        $("#promoMsg").text("Invalid code. Try LAYALI10 for 10% off.");
      }
    });

    renderCart();
  }

  // ---------- Favorites Page Logic ----------
  if ($("body").hasClass("page-favorites")) {
    function renderFavorites() {
      var favs = getFavorites();
      $("#favItemCountLabel").text(favs.length + (favs.length === 1 ? " item saved" : " items saved"));

      if (!favs.length) {
        $("#favoritesGrid").html(
          '<div class="empty-state" style="grid-column:1/-1;">' +
            '<p>No fragrances saved in your favorites yet.</p>' +
          '</div>'
        );
        return;
      }

      var cardsHtml = favs.map(function (id) {
        var prod = findProduct(id);
        return (
          '<article class="fav-card" data-id="' + prod.id + '">' +
            '<div class="fav-img-wrap">' +
              '<img src="' + prod.img + '" alt="' + prod.name + '">' +
              '<button type="button" class="fav-remove-heart" aria-label="Remove ' + prod.name + ' from favorites">' +
                '<svg viewBox="0 0 24 24"><path d="M12 20.5S3 15 3 8.8C3 5.9 5.2 4 7.6 4c1.8 0 3.4 1 4.4 2.6C13 5 14.6 4 16.4 4 18.8 4 21 5.9 21 8.8 21 15 12 20.5 12 20.5z"/></svg>' +
              '</button>' +
            '</div>' +
            '<div class="fav-body">' +
              '<h3>' + prod.name + '</h3>' +
              '<div class="fav-meta">' +
                '<span>' + prod.size + '</span>' +
                '<span class="fav-price">' + formatMoney(prod.price) + '</span>' +
              '</div>' +
              '<button type="button" class="fav-add-btn">Add to cart</button>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      $("#favoritesGrid").html(cardsHtml);
    }

    $("#favoritesGrid").on("click", ".fav-remove-heart", function () {
      var id = $(this).closest(".fav-card").data("id");
      toggleFavorite(id);
      renderFavorites();
    });

    $("#favoritesGrid").on("click", ".fav-add-btn", function () {
      var id = $(this).closest(".fav-card").data("id");
      addToCart(id, 1);
    });

    renderFavorites();
  }

  // ---------- Checkout Page Logic ----------
  if ($("body").hasClass("page-checkout")) {
    var cart = getCart();
    var promoCode = readJSON(STORAGE_PROMO, "");
    var subtotal = 0;

    var summaryHtml = cart.map(function (item) {
      var prod = findProduct(item.id);
      var line = prod.price * item.qty;
      subtotal += line;
      return (
        '<div class="co-summary-item">' +
          '<img src="' + prod.img + '" alt="' + prod.name + '">' +
          '<div class="co-summary-info">' +
            '<strong>' + prod.name + '</strong>' +
            '<span>' + prod.size + ', qty ' + item.qty + '</span>' +
          '</div>' +
          '<span class="co-summary-price">' + formatMoney(line) + '</span>' +
        '</div>'
      );
    }).join("");

    var discount = promoCode === "LAYALI10" ? subtotal * 0.1 : 0;
    var total = Math.max(0, subtotal - discount);

    $("#checkoutItemsList").html(summaryHtml || "<p style='color:#aaa;margin-bottom:14px;'>No items in cart.</p>");
    $("#coSubtotal").text(formatMoney(subtotal));
    $("#coTotal").text(formatMoney(total));

    $(".payment-card").on("click", function () {
      $(".payment-card").removeClass("active");
      $(this).addClass("active").find("input").prop("checked", true);
      var method = $(this).data("method");
      $("#cardFields").toggle(method === "card");
    });

    $("#checkoutForm").on("submit", function (e) {
      e.preventDefault();
      var email = ($("#coEmail").val() || "").trim();
      var firstName = ($("#coFirstName").val() || "").trim();
      var address = ($("#coAddress").val() || "").trim();
      var method = $("input[name='paymentMethod']:checked").val();

      if (!email || !firstName || !address) {
        $("#checkoutMsg").text("Please fill in your contact email, name, and shipping address.");
        return;
      }
      if (method === "card" && !($("#coCardNumber").val() || "").trim()) {
        $("#checkoutMsg").text("Please enter a card number or select Cash on delivery.");
        return;
      }

      $("#checkoutMsg").text("");
      var orders = readJSON("layali_orders_v1", []);
      orders.unshift({
        id: "CMD" + Date.now().toString().slice(-6),
        client: firstName + " " + ($("#coLastName").val() || "").trim(),
        email: email,
        phone: ($("#coPhone").val() || "").trim(),
        city: ($("#coCity").val() || "").trim(),
        date: new Date().toLocaleDateString("fr-FR"),
        total: total,
        status: "En attente",
        items: cart.map(function (i) {
          return { name: findProduct(i.id).name, qty: i.qty, price: findProduct(i.id).price };
        })
      });
      writeJSON("layali_orders_v1", orders);
      saveCart([]);
      $("#checkoutForm").hide();
      $("#orderConfirmation").fadeIn(300);
      $("#orderConfirmText").text(
        "Thank you, " + firstName + ". Your LAYALI order (" + formatMoney(total) + ") has been placed and a confirmation note was prepared for " + email + "."
      );
    });
  }

  // ---------- Account icon menu (logout) ----------
  $(document).on("click", '.icons a[aria-label="Account"]', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if ($("#accountMenu").length) {
      $("#accountMenu").remove();
      return;
    }
    var user = readJSON(STORAGE_USER, null);
    if (!user) {
      window.location.href = "signup.html";
      return;
    }
    var rect = this.getBoundingClientRect();
    var $menu = $('<div class="account-menu" id="accountMenu"><p></p><button type="button" id="logoutBtn">Log out</button></div>');
    $menu.find("p").text(user.name || user.identifier || user.provider || "My account");
    $menu.css({ top: rect.bottom + 14, right: Math.max(12, $(window).width() - rect.right - 20) });
    $("body").append($menu);
  });

  $(document).on("click", "#logoutBtn", function () {
    localStorage.removeItem(STORAGE_USER);
    window.location.href = "signup.html";
  });

  $(document).on("click", function (e) {
    if (!$(e.target).closest("#accountMenu").length) $("#accountMenu").remove();
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape") $("#accountMenu").remove();
  });

  $(window).on("scroll resize", function () {
    $("#accountMenu").remove();
  });

  // ---------- Newsletter Form ----------
  $("#newsForm").on("submit", function (e) {
    e.preventDefault();
    var email = ($("#email").val() || "").trim();
    var $msg = $("#newsMsg");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $msg.addClass("err").text("Please enter a valid email address.");
      return;
    }
    $msg.removeClass("err").text("Thank you for subscribing!");
    this.reset();
  });

  // ---------- IntersectionObserver Scroll Reveal ----------
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    $(".reveal").addClass("visible");
  }

  updateHeaderBadges();
});