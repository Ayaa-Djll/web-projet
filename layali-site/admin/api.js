// Données de démo. Le backend remplace uniquement ce fichier (fetch au lieu de localStorage).
var CUR = "$"; // même devise que le site client
var SEED = {
  products: [
    { id: "p1", name: "Luxurious Elixir Rough", category: "Parfums", price: 220, stock: 14, img: "../img/oca.png", description: "" },
    { id: "p3", name: "Luxurious Elixir", category: "Parfums", price: 250, stock: 9, img: "../img/oca (3).png", description: "" },
    { id: "p4", name: "The Golden Legacy", category: "Parfums", price: 160, stock: 0, img: "../img/rouge (1).jpeg", description: "" }
  ],
  categories: [
    { id: "k1", name: "Parfums", img: "../img/ph1.png" },
    { id: "k2", name: "Musc", img: "../img/ph5.png" },
    { id: "k3", name: "Coffrets", img: "../img/ph4.png" }
  ],
  orders: [
    { id: "CMD1247", client: "Aya Djll", email: "aya@email.com", phone: "+213 671 23 45 67", city: "Alger", date: "22/12/2026", total: 690, status: "En attente", items: [{ name: "Luxurious Elixir Rough", qty: 2, price: 220 }, { name: "Luxurious Elixir", qty: 1, price: 250 }] },
    { id: "CMD1246", client: "Sara M.", email: "sara@email.com", phone: "0555 66 77 88", city: "Blida", date: "21/12/2026", total: 250, status: "Confirmée", items: [{ name: "Luxurious Elixir", qty: 1, price: 250 }] },
    { id: "CMD1245", client: "Lina B.", email: "lina@email.com", phone: "0777 88 99 00", city: "Oran", date: "20/11/2026", total: 160, status: "Livrée", items: [{ name: "The Golden Legacy", qty: 1, price: 160 }] }
  ]
};
var API = {
  // GET /api/{name}
  list: function (name) {
    var key = "layali_" + (name === "orders" ? "orders_v1" : "admin_" + name);
    var saved = JSON.parse(localStorage.getItem(key) || "null");
    if (name === "orders") {
      // commandes du checkout client + exemples
      var ids = (saved || []).map(function (o) { return o.id; });
      return (saved || []).concat(SEED.orders.filter(function (o) { return ids.indexOf(o.id) < 0; }));
    }
    return saved || SEED[name];
  },
  // PUT /api/{name}
  save: function (name, data) {
    var key = "layali_" + (name === "orders" ? "orders_v1" : "admin_" + name);
    localStorage.setItem(key, JSON.stringify(data));
  }
};
