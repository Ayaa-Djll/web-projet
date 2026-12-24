var user = JSON.parse(localStorage.getItem("layali_user_v1") || "null");
if (!user || user.role !== "admin") location.replace("../signin.html");

var page = document.body.dataset.page;
var main = document.getElementById("main");
var modal = document.getElementById("modal");
var query = "", filter = "";

function esc(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; });
}
function money(n) { return Number(n).toLocaleString("fr-FR") + " " + CUR; }
function badge(s) { return '<span class="badge ' + { "En attente": "wait", "Annulée": "no" }[s] + '">' + esc(s) + "</span>"; }
function btn(act, id, label) { return '<button data-act="' + act + '" data-id="' + esc(id) + '">' + label + "</button>"; }
function table(heads, rows) {
  return '<div class="box scroll"><table><tr>' + heads.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr>" +
    (rows.map(function (r) { return "<tr><td>" + r.join("</td><td>") + "</td></tr>"; }).join("") || '<tr><td colspan="9">Aucun résultat</td></tr>') + "</table></div>";
}
function match(o) { return JSON.stringify(Object.values(o)).toLowerCase().includes(query); }
function orderLink(o) { return '<a href="commande.html?id=' + encodeURIComponent(o.id) + '">Voir</a>'; }
function clients() {
  var map = {};
  API.list("orders").forEach(function (o) {
    map[o.email] = map[o.email] || { name: o.client, email: o.email, phone: o.phone, count: 0 };
    map[o.email].count++;
  });
  return Object.values(map);
}

var nav = [["dashboard", "Dashboard"], ["produits", "Produits"], ["categories", "Catégories"], ["commandes", "Commandes"], ["clients", "Clients"], ["profil", "Mon profil"]];
document.getElementById("side").innerHTML = '<img src="../img/logo p back.png" alt="LAYALI">' +
  nav.map(function (n) {
    var on = page === n[0] || (page === "commande" && n[0] === "commandes");
    return '<a class="' + (on ? "on" : "") + '" href="' + n[0] + '.html">' + n[1] + "</a>";
  }).join("") + '<button id="logout">Déconnexion</button>';
document.getElementById("logout").onclick = function () {
  localStorage.removeItem("layali_user_v1");
  location.href = "../signin.html";
};

var views = {
  dashboard: function () {
    var o = API.list("orders");
    var stats = [["Produits", API.list("products").length], ["Clients", clients().length], ["Commandes", o.length],
      ["En attente", o.filter(function (x) { return x.status === "En attente"; }).length],
      ["Montant total", money(o.reduce(function (s, x) { return s + (x.status === "Annulée" ? 0 : x.total); }, 0))]];
    var months = {};
    o.forEach(function (x) { var m = x.date.slice(3); months[m] = (months[m] || 0) + 1; });
    var keys = Object.keys(months).sort(function (a, b) { return a.split("/").reverse().join().localeCompare(b.split("/").reverse().join()); });
    var max = Math.max.apply(null, Object.values(months).concat(1));
    return ["Tableau de bord", "Vue d’ensemble de votre boutique", "",
      '<div class="grid">' + stats.map(function (s) { return '<div class="box stat"><b>' + s[1] + "</b>" + s[0] + "</div>"; }).join("") + "</div>" +
      '<div class="box"><h2>Évolution des commandes</h2><div class="chart">' + keys.map(function (k) {
        return '<div><span>' + months[k] + '</span><i style="height:' + months[k] / max * 130 + 'px"></i>' + esc(k) + "</div>";
      }).join("") + "</div></div><h2>Dernières commandes</h2>" +
      table(["N°", "Date", "État", ""], o.slice(0, 5).map(function (x) { return [esc(x.id), esc(x.date), badge(x.status), orderLink(x)]; }))];
  },
  produits: function () {
    return ["Gestion des produits", "Gérez vos produits facilement", btn("product", "", "+ Ajouter un produit"),
      table(["Image", "Nom", "Catégorie", "Prix", "Stock", "Actions"], API.list("products").filter(match).map(function (p) {
        return ['<img class="thumb" src="' + esc(p.img) + '" alt="">', esc(p.name), esc(p.category), money(p.price),
          p.stock > 0 ? '<span class="badge">' + p.stock + " en stock</span>" : '<span class="badge no">Rupture</span>',
          btn("product", p.id, "Modifier") + btn("delProduct", p.id, "Supprimer")];
      }))];
  },
  categories: function () {
    var products = API.list("products");
    return ["Gestion des catégories", "Organisez vos produits par catégorie", btn("category", "", "+ Ajouter une catégorie"),
      '<div class="grid">' + API.list("categories").filter(match).map(function (c) {
        var n = products.filter(function (p) { return p.category === c.name; }).length;
        return '<div class="box cat"><img src="' + esc(c.img) + '" alt=""><h2>' + esc(c.name) + "</h2><p>" + n + " produit(s)</p>" +
          btn("category", c.id, "Modifier") + btn("delCategory", c.id, "Supprimer") + "</div>";
      }).join("") + "</div>"];
  },
  commandes: function () {
    var sel = '<select id="filter"><option value="">Tous les états</option>' + ["En attente", "Confirmée", "Livrée", "Annulée"].map(function (s) {
      return "<option" + (s === filter ? " selected" : "") + ">" + s + "</option>";
    }).join("") + "</select>";
    return ["Gestion des commandes", "Suivez toutes les commandes", sel,
      table(["N° Commande", "Client", "Date", "Montant", "État", "Actions"], API.list("orders").filter(match).filter(function (o) { return !filter || o.status === filter; }).map(function (o) {
        return [esc(o.id), esc(o.client), esc(o.date), money(o.total), badge(o.status), orderLink(o)];
      }))];
  },
  commande: function () {
    var id = new URLSearchParams(location.search).get("id");
    var o = API.list("orders").find(function (x) { return x.id === id; });
    if (!o) return ["Commande introuvable", "", '<a href="commandes.html">← Retour</a>', ""];
    return ["Détails de la commande " + esc(o.id), "", '<a href="commandes.html">← Retour</a>',
      '<div class="grid two"><div class="box"><h2>Informations client</h2><p>' + [o.client, o.email, o.phone, o.city].map(esc).join("<br>") +
      "</p><h2>Produits commandés</h2>" + o.items.map(function (i) { return "<p>" + esc(i.name) + " × " + i.qty + " : " + money(i.price * i.qty) + "</p>"; }).join("") +
      '</div><div class="box"><h2>Total : ' + money(o.total) + "</h2><p>Date : " + esc(o.date) + "</p><p>État actuel : " + badge(o.status) + "</p>" +
      '<select id="status">' + ["En attente", "Confirmée", "Livrée", "Annulée"].map(function (s) { return "<option" + (s === o.status ? " selected" : "") + ">" + s + "</option>"; }).join("") +
      "</select> " + btn("status", o.id, "Mettre à jour") + "</div></div>"];
  },
  clients: function () {
    return ["Gestion des clients", "Consultez vos clients", "",
      table(["Client", "Email", "Téléphone", "Nb commandes"], clients().filter(match).map(function (c) { return [esc(c.name), esc(c.email), esc(c.phone), c.count]; }))];
  },
  profil: function () {
    return ["Mon profil", "", "", '<div class="box"><p>Nom : ' + esc(user.name) + "</p><p>Email : " + esc(user.identifier) + "</p></div>"];
  }
};

function render() {
  var v = views[page]();
  document.getElementById("content").innerHTML = '<header><div><h1>' + v[0] + "</h1><p>" + v[1] + "</p></div>" + v[2] + "</header>" + v[3];
}

function openForm(type, id) {
  var name = type === "product" ? "products" : "categories";
  var list = API.list(name);
  var item = list.find(function (x) { return x.id === id; }) || {};
  function field(key, label, kind) {
    return "<label>" + label + '<input name="' + key + '" type="' + kind + '" min="0" value="' + esc(item[key]) + '" required></label>';
  }
  modal.innerHTML = '<form method="dialog"><h2>' + (id ? "Modifier" : "Ajouter") + (type === "product" ? " un produit" : " une catégorie") + "</h2>" +
    field("name", "Nom", "text") +
    (type === "product" ? '<label>Description<textarea name="description">' + esc(item.description) + "</textarea></label>" +
      field("price", "Prix (" + CUR + ")", "number") + field("stock", "Stock", "number") +
      '<label>Catégorie<select name="category">' + API.list("categories").map(function (c) {
        return "<option" + (c.name === item.category ? " selected" : "") + ">" + esc(c.name) + "</option>";
      }).join("") + "</select></label>" : "") +
    '<label>Image<input name="file" type="file" accept="image/*"></label>' +
    '<button value="cancel" formnovalidate>Annuler</button><button value="ok">Enregistrer</button></form>';
  var form = modal.querySelector("form");
  form.onsubmit = function (e) {
    if (e.submitter.value !== "ok") return;
    e.preventDefault();
    var data = Object.fromEntries(new FormData(form));
    var file = data.file;
    delete data.file;
    function done(img) {
      if (type === "product") { data.price = Number(data.price); data.stock = Number(data.stock); }
      var next = Object.assign({}, item, data, { id: item.id || "x" + Date.now(), img: img || item.img || "../img/oca.png" });
      var i = list.findIndex(function (x) { return x.id === next.id; });
      if (i < 0) list.push(next); else list[i] = next;
      try { API.save(name, list); } catch (err) { alert("Image trop grande."); return; }
      modal.close();
      render();
    }
    if (!file.size) return done();
    var reader = new FileReader();
    reader.onload = function () { done(reader.result); };
    reader.readAsDataURL(file);
  };
  modal.showModal();
}

main.innerHTML = '<input id="search" type="search" placeholder="Rechercher..."><div id="content"></div>';
document.getElementById("search").oninput = function (e) { query = e.target.value.toLowerCase(); render(); };
main.onchange = function (e) { if (e.target.id === "filter") { filter = e.target.value; render(); } };
main.onclick = function (e) {
  var b = e.target.closest("[data-act]");
  if (!b) return;
  var act = b.dataset.act, id = b.dataset.id;
  if (act === "product" || act === "category") return openForm(act, id);
  if (act === "status") {
    var orders = API.list("orders");
    orders.find(function (o) { return o.id === id; }).status = document.getElementById("status").value;
    API.save("orders", orders);
  } else if (confirm("Supprimer cet élément ?")) {
    var name = act === "delProduct" ? "products" : "categories";
    API.save(name, API.list(name).filter(function (x) { return x.id !== id; }));
  }
  render();
};
render();
