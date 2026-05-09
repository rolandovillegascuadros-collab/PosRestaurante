const CLP = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });

const state = {
  category: "Todos",
  role: "Administrador",
  activeTable: 1,
  modificationAuthorized: false,
  currentUser: null,
  sales: [],
  reservations: [],
  kitchen: [],
  currentOrderType: "consumo",
  content: {
    name: "Restaurante Central",
    title: "Restaurante Central",
    description: "Operacion moderna para comedor, delivery, reservas, cocina, caja, trabajadores y estacionamiento.",
    address: "Av. Principal 123, Santiago",
    contact: "Instagram @restaurantecentral · Facebook Restaurante Central · contacto@restaurante.cl",
    whatsapp: "56912345678",
    instagram_url: "",
    facebook_url: "",
    logo_url: "",
    company_run: "",
    company_business_type: "",
    show_sushi_builder: true,
    latitude: "",
    longitude: "",
    shift_radius_m: 120
  }
};

if (window.APP_BOOTSTRAP?.content) {
  state.content = { ...state.content, ...window.APP_BOOTSTRAP.content };
  state.content.show_sushi_builder = state.content.show_sushi_builder === true || Number(state.content.show_sushi_builder ?? 1) === 1;
}

let roles = {
  Administrador: ["POS", "Cocina", "Caja", "Inventario", "Estacionamiento", "Trabajadores", "Administracion", "Reportes"],
  Cajero: ["POS", "Caja", "Inventario", "Estacionamiento", "Reportes"],
  Garzón: ["POS", "Cocina"],
  Cocina: ["Cocina"],
  Repartidor: ["Cocina"],
  Supervisor: ["POS", "Cocina", "Caja", "Inventario", "Estacionamiento", "Trabajadores", "Reportes"]
};

let modules = ["POS", "Cocina", "Caja", "Inventario", "Estacionamiento", "Trabajadores", "Administracion", "Reportes"];

let products = [
  { id: "bebida", name: "Bebida lata", category: "Bebidas", price: 1600, type: "stock", stock: 42, icon: "B", tones: ["#0f766e", "#53b3a8"] },
  { id: "agua", name: "Agua mineral", category: "Bebidas", price: 1200, type: "stock", stock: 28, icon: "A", tones: ["#3576a8", "#7cc6e8"] },
  { id: "ramen", name: "Ramen de la casa", category: "Platos", price: 8900, type: "dish", available: true, icon: "R", tones: ["#be3f2b", "#d79b32"] },
  { id: "ceviche", name: "Ceviche nikkei", category: "Platos", price: 9900, type: "dish", available: true, icon: "C", tones: ["#0f766e", "#d79b32"] },
  { id: "burger", name: "Burger parrillera", category: "Platos", price: 7600, type: "dish", available: false, icon: "P", tones: ["#7c3f2a", "#d79b32"] },
  { id: "promo50", name: "Promo 50 cortes eleccion", category: "Sushi", price: 29900, type: "dish", available: true, icon: "50", tones: ["#1b1a17", "#be3f2b"] },
  { id: "mixta", name: "Promo mixta definida", category: "Sushi", price: 21900, type: "dish", available: true, icon: "M", tones: ["#303b75", "#c34f61"] },
  { id: "postre", name: "Torta tres leches", category: "Postres", price: 4200, type: "dish", available: true, icon: "T", tones: ["#8a5a2b", "#e2b46f"] }
];

let promos = [
  ["10 cortes a eleccion", "1 roll configurable", 6900],
  ["20 cortes a eleccion", "2 rolls configurables", 12900],
  ["30 cortes a eleccion", "3 rolls configurables", 18900],
  ["40 cortes a eleccion", "4 rolls configurables", 23900],
  ["50 cortes a eleccion", "5 rolls configurables", 29900],
  ["80 cortes a eleccion", "8 rolls configurables", 45900],
  ["100 cortes a eleccion", "10 rolls configurables", 54900],
  ["Promo mixta", "Caracteristicas definidas para carta", 21900]
];

let tables = Array.from({ length: 12 }, (_, index) => ({ id: index + 1, code: `Mesa ${index + 1}`, order: [] }));

let workers = [
  { name: "Camila Rojas", role: "Garzón", in: "09:00", out: "17:30", rate: 3600, near: true },
  { name: "Luis Mena", role: "Cocina", in: "10:00", out: "18:45", rate: 3900, near: true },
  { name: "Daniela Soto", role: "Cajero", in: "12:00", out: "20:00", rate: 4100, near: false }
];

let schema = window.APP_BOOTSTRAP?.schema || ["categorias", "mesas", "reservas", "platos", "tipos_platos", "menus", "ventas", "pagos", "usuarios", "roles", "caja", "pedidos", "cocina", "trabajadores", "turnos", "estacionamientos", "monedas", "metodos_pago"];
let sushiPromotions = window.APP_BOOTSTRAP?.sushiPromotions || [];
let users = window.APP_BOOTSTRAP?.users || [];
let parkingEvents = window.APP_BOOTSTRAP?.parkingEvents || [];
let parkingSpotCount = window.APP_BOOTSTRAP?.parking?.spots || 20;
let announcements = window.APP_BOOTSTRAP?.announcements || [];
let expenses = window.APP_BOOTSTRAP?.expenses || [];
let supplierDocuments = window.APP_BOOTSTRAP?.supplierDocuments || [];
let categoryTree = window.APP_BOOTSTRAP?.categoryTree || [];
let productAddons = window.APP_BOOTSTRAP?.productAddons || [];
let tipRules = window.APP_BOOTSTRAP?.tipRules || [];
let tips = window.APP_BOOTSTRAP?.tips || [];
let attendance = window.APP_BOOTSTRAP?.attendance || [];
let reviews = window.APP_BOOTSTRAP?.reviews || [];
let businessHours = window.APP_BOOTSTRAP?.businessHours || [];
let cashClosures = window.APP_BOOTSTRAP?.cashClosures || [];
let productStats = window.APP_BOOTSTRAP?.productStats || [];
const themes = [
  ["classic", "Clasico familiar"], ["sushi", "Sushi neon"], ["parrilla", "Parrilla fuego"], ["cafeteria", "Cafeteria"], ["marino", "Marino"], ["vegano", "Vegano"], ["bistro", "Bistro"], ["rapido", "Comida rapida"], ["premium", "Premium oscuro"], ["pasteleria", "Pasteleria"], ["mexicano", "Mexicano"], ["italiano", "Italiano"], ["peruano", "Peruano"], ["bar", "Bar nocturno"], ["foodtruck", "Food truck"], ["minimal", "Minimal"], ["campestre", "Campestre"], ["asiatico", "Asiatico"], ["brunch", "Brunch"], ["urbano", "Urbano"]
];
let printers = window.APP_BOOTSTRAP?.printers || [
  { target: "cocina", name: "Comanda cocina", connectionType: "ip", address: "192.168.1.40:9100", enabled: true },
  { target: "caja", name: "Caja 80mm", connectionType: "ip", address: "192.168.1.41:9100", enabled: true },
  { target: "barra", name: "Barra 80mm", connectionType: "bluetooth", address: "BT-BARRA", enabled: true },
  { target: "garzon", name: "Garzon 80mm", connectionType: "bluetooth", address: "BT-GARZON", enabled: true }
];

if (window.APP_BOOTSTRAP) {
  products = window.APP_BOOTSTRAP.products || products;
  promos = window.APP_BOOTSTRAP.promos || promos;
  roles = window.APP_BOOTSTRAP.roles || roles;
  modules = window.APP_BOOTSTRAP.modules || modules;
  tables = (window.APP_BOOTSTRAP.tables || tables).map((table) => ({ ...table, order: table.order || [] }));
  workers = window.APP_BOOTSTRAP.workers || workers;
  schema = window.APP_BOOTSTRAP.schema || schema;
  sushiPromotions = window.APP_BOOTSTRAP.sushiPromotions || sushiPromotions;
  users = window.APP_BOOTSTRAP.users || users;
  parkingEvents = window.APP_BOOTSTRAP.parkingEvents || parkingEvents;
  parkingSpotCount = window.APP_BOOTSTRAP.parking?.spots || parkingSpotCount;
  announcements = window.APP_BOOTSTRAP.announcements || announcements;
  expenses = window.APP_BOOTSTRAP.expenses || expenses;
  supplierDocuments = window.APP_BOOTSTRAP.supplierDocuments || supplierDocuments;
  categoryTree = window.APP_BOOTSTRAP.categoryTree || categoryTree;
  productAddons = window.APP_BOOTSTRAP.productAddons || productAddons;
  tipRules = window.APP_BOOTSTRAP.tipRules || tipRules;
  tips = window.APP_BOOTSTRAP.tips || tips;
  attendance = window.APP_BOOTSTRAP.attendance || attendance;
  reviews = window.APP_BOOTSTRAP.reviews || reviews;
  businessHours = window.APP_BOOTSTRAP.businessHours || businessHours;
  cashClosures = window.APP_BOOTSTRAP.cashClosures || cashClosures;
  productStats = window.APP_BOOTSTRAP.productStats || productStats;
  printers = window.APP_BOOTSTRAP.printers || printers;
  state.sales = (window.APP_BOOTSTRAP.sales || []).map((sale) => ({
    ...sale,
    date: sale.createdAt ? new Date(sale.createdAt.replace(" ", "T")) : new Date()
  }));
  state.reservations = window.APP_BOOTSTRAP.reservations || state.reservations;
  state.kitchen = (window.APP_BOOTSTRAP.openOrders || []).map((order) => ({
    id: order.id,
    orderNumber: order.orderNumber,
    table: order.table,
    type: order.type,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    address: order.address,
    paymentMethod: order.paymentMethod,
    prepMinutes: order.prepMinutes,
    status: order.status,
    total: order.total,
    startedAt: order.startedAt,
    started: order.startedAt ? new Date(order.startedAt.replace(" ", "T")).getTime() : Date.now(),
    routeStartedAt: order.routeStartedAt,
    deliveredAt: order.deliveredAt,
    items: order.items || []
  }));
}

function hydrateTablesFromOpenOrders() {
  if (!Array.isArray(tables) || !state.kitchen.length) return;
  state.kitchen
    .filter((ticket) => ticket.type === "consumo" && !["entregado", "pagado"].includes(ticket.status))
    .forEach((ticket) => {
      const table = tables.find((item) => item.code === ticket.table || Number(item.id) === Number(ticket.table));
      if (table) table.order = (ticket.items || []).map((item) => ({ ...item, id: item.id || item.name }));
    });
}

hydrateTablesFromOpenOrders();

try {
  const savedUser = JSON.parse(localStorage.getItem("restaurantUser") || "null");
  if (savedUser?.role) {
    state.currentUser = savedUser;
    state.role = savedUser.role;
  }
} catch {
  localStorage.removeItem("restaurantUser");
}

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const workerRoles = ["Administrador Local", "Cajero o Recepcionista", "Ayudante de cocina", "Maestro de cocina", "Garzon", "Repartidor"];

function money(value) {
  return CLP.format(Math.max(0, Math.round(Number(value) || 0)));
}

const weekdayLabels = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"];

function reportPeriod(dateValue) {
  const date = dateValue instanceof Date ? dateValue : new Date(String(dateValue || "").replace(" ", "T"));
  if (Number.isNaN(date.getTime())) return "mensual";
  const now = new Date();
  const dayMs = 24 * 60 * 60 * 1000;
  if (date.toDateString() === now.toDateString()) return "diario";
  if ((now - date) / dayMs <= 7) return "semanal";
  return "mensual";
}

function pendingPaymentOrders() {
  return state.kitchen.filter((ticket) =>
    ["retiro", "reparto"].includes(ticket.type)
    && !["pagado", "cancelado"].includes(ticket.status)
  );
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => el.classList.remove("show"), 2600);
}

async function apiPost(action, payload) {
  const response = await fetch(`api.php?action=${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok || !data.ok) {
    throw new Error(data.error || "No se pudo guardar en base de datos.");
  }
  return data;
}

async function apiSubmit(action, payload) {
  const isFormData = payload instanceof FormData;
  const response = await fetch(`api.php?action=${action}`, {
    method: "POST",
    headers: isFormData ? {} : { "Content-Type": "application/json" },
    body: isFormData ? payload : JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok || !data.ok) {
    throw new Error(data.error || "No se pudo guardar en base de datos.");
  }
  return data;
}

function renderContent() {
  document.body.dataset.theme = state.content.theme_key || "classic";
  if ($("#brandName")) $("#brandName").textContent = state.content.name;
  if ($("#publicTitle")) $("#publicTitle").textContent = state.content.title;
  if ($("#publicDescription")) $("#publicDescription").textContent = state.content.description;
  if ($("#addressText")) $("#addressText").textContent = state.content.address;
  if ($("#contactText")) $("#contactText").textContent = state.content.contact;
  if ($("#whatsappTop")) $("#whatsappTop").href = `https://wa.me/${state.content.whatsapp}`;
  if ($("#publicWhatsapp")) $("#publicWhatsapp").href = `https://wa.me/${state.content.whatsapp}`;
  if ($("#publicInstagram")) $("#publicInstagram").href = state.content.instagram_url || "#";
  if ($("#publicFacebook")) $("#publicFacebook").href = state.content.facebook_url || "#";
  if ($("#brandMark") && state.content.logo_url) $("#brandMark").innerHTML = `<img src="${state.content.logo_url}" alt="">`;
  if ($("#creditLocalName")) $("#creditLocalName").textContent = state.content.name;
  if ($("#sushiBuilderPanel")) $("#sushiBuilderPanel").style.display = state.content.show_sushi_builder ? "" : "none";
  if ($("#themeSelect")) $("#themeSelect").innerHTML = themes.map(([key, label]) => `<option value="${key}" ${key === (state.content.theme_key || "classic") ? "selected" : ""}>${label}</option>`).join("");
}

function renderCategories() {
  if (!$("#categoryFilters")) return;
  const categories = ["Todos", ...new Set(products.map((p) => p.category))];
  $("#categoryFilters").innerHTML = categories.map((category) =>
    `<button type="button" class="${category === state.category ? "active" : ""}" data-category="${category}">${category}</button>`
  ).join("");
}

function renderCategoryControls() {
  const categoryOptions = categoryTree.map((category) => `<option value="${category.name}">${category.name}</option>`).join("");
  if ($("#productCategory")) $("#productCategory").innerHTML = categoryOptions;
  if ($("#subcategoryCategory")) $("#subcategoryCategory").innerHTML = categoryTree.map((category) => `<option value="${category.id}">${category.name}</option>`).join("");
  renderProductSubcategories();
  if ($("#categoryAdminList")) {
    $("#categoryAdminList").innerHTML = categoryTree.map((category) => `
      <div class="category-row">
        <span><strong>${category.name}</strong><br><small>${category.subcategories.map((item) => item.name).join(", ") || "Sin subcategorias"}</small></span>
        <input data-category-name="${category.id}" value="${category.name}" aria-label="Nombre categoria">
        <button class="state-button" data-update-category="${category.id}" type="button">Actualizar</button>
        <button class="state-button" data-delete-category="${category.id}" type="button">Eliminar</button>
      </div>
    `).join("");
  }
}

function renderProductSubcategories() {
  if (!$("#productSubcategory")) return;
  const category = categoryTree.find((item) => item.name === $("#productCategory")?.value) || categoryTree[0];
  $("#productSubcategory").innerHTML = (category?.subcategories || []).map((item) => `<option value="${item.name}">${item.name}</option>`).join("");
}

function renderMenu() {
  if (!$("#menuGrid")) return;
  const visible = products.filter((product) => state.category === "Todos" || product.category === state.category);
  $("#menuGrid").innerHTML = visible.map((product) => {
    const unavailable = product.type === "dish" && !product.available;
    return `
      <article class="menu-card ${unavailable ? "unavailable" : ""}">
        <div class="dish-art" style="--tone-a:${product.tones[0]};--tone-b:${product.tones[1]}">${product.imagePath ? `<img src="${product.imagePath}" alt="">` : product.icon}</div>
        <div class="menu-card-body">
          <header>
            <h3>${product.name}</h3>
            <span class="price">${money(product.price)}</span>
          </header>
          <p>${product.category} · ${product.type === "stock" ? `${product.stock} unidades disponibles` : unavailable ? "No disponible" : "Disponible"}</p>
        </div>
      </article>`;
  }).join("");
}

function renderPromos() {
  if (!$("#promoList")) return;
  $("#promoList").innerHTML = promos.map(([name, detail, price]) =>
    `<div class="promo-item"><span><strong>${name}</strong><br>${detail}</span><strong>${money(price)}</strong></div>`
  ).join("");
}

function renderRoles() {
  if (!state.currentUser) {
    document.body.classList.remove("is-authenticated");
    $$(".module").forEach((module) => {
      module.style.display = "none";
    });
    $$("[data-nav-module]").forEach((link) => {
      link.hidden = true;
    });
    return;
  }

  document.body.classList.add("is-authenticated");
  if ($("#currentUserName")) $("#currentUserName").textContent = `${state.currentUser.name} · ${state.currentUser.role}`;
  state.role = state.currentUser.role;
  if ($("#roleSelect")) $("#roleSelect").innerHTML = `<option selected>${state.role}</option>`;
  const allowed = roles[state.role] || state.currentUser.modules || [];
  $$("[data-nav-module]").forEach((link) => {
    link.hidden = !(allowed.includes(link.dataset.navModule) || state.role === "Administrador");
  });
  if ($("#roleAccess")) $("#roleAccess").innerHTML = modules.map((module) =>
    `<span class="role-chip ${allowed.includes(module) ? "allowed" : "locked"}">${allowed.includes(module) ? "✓" : "×"} ${module}</span>`
  ).join("");
  $$(".module").forEach((module) => {
    const name = module.dataset.module;
    module.style.display = allowed.includes(name) || state.role === "Administrador" ? "" : "none";
  });
  renderRoleSpecificTools();
}

function renderRoleSpecificTools() {
  const isAdmin = ["Administrador", "Administrador Local"].includes(state.currentUser?.role);
  const isSystemAdmin = state.currentUser?.role === "Administrador";
  const isLocalAdmin = ["Administrador", "Administrador Local"].includes(state.currentUser?.role);
  $$(".parking-admin-tools, .parking-history-panel").forEach((element) => {
    element.style.display = isAdmin ? "" : "none";
  });
  $$(".admin-system-only").forEach((element) => {
    element.style.display = isSystemAdmin ? "" : "none";
  });
  $$(".admin-local-only").forEach((element) => {
    element.style.display = isLocalAdmin ? "" : "none";
  });
  document.body.classList.toggle("is-worker", state.currentUser?.type === "worker");
}

function renderTables() {
  if (!$("#tableGrid")) return;
  $("#tableGrid").innerHTML = tables.map((table) =>
    `<button class="table-button ${table.id === state.activeTable ? "active" : ""} ${table.order.length ? "busy" : ""}" data-table="${table.id}">
      ${table.code || `Mesa ${table.id}`}<br><small>${table.order.length ? money(orderTotal(table.order)) : "Libre"}</small>
    </button>`
  ).join("");
}

function renderProducts() {
  if (!$("#productSearch") || !$("#quickProducts")) return;
  const query = $("#productSearch").value.toLowerCase();
  const visible = products.filter((product) => product.name.toLowerCase().includes(query));
  $("#quickProducts").innerHTML = visible.map((product) => {
    const disabled = product.type === "stock" ? product.stock <= 0 : !product.available;
    return `<button class="product-button" data-product="${product.id}" ${disabled ? "disabled" : ""}>${product.name}<br><small>${money(product.price)}</small></button>`;
  }).join("");
  renderProductAddons();
}

function renderProductAddons() {
  if (!$("#productAddonPanel")) return;
  $("#productAddonPanel").innerHTML = productAddons.length ? `
    <strong>Agregados para platos</strong>
    <div class="filter-tabs">
      ${productAddons.map((addon) => `<label class="role-chip"><input type="checkbox" data-order-addon="${addon.id}"> ${addon.name} +${money(addon.price)}</label>`).join("")}
    </div>
  ` : `<strong>Agregados para platos</strong><p>El administrador local aun no define agregados.</p>`;
}

function renderOrderMeta() {
  if (!$("#orderType")) return;
  state.currentOrderType = $("#orderType").value;
  const isConsumption = state.currentOrderType === "consumo";
  $$(".delivery-field").forEach((field) => field.style.display = state.currentOrderType === "reparto" ? "" : "none");
  if ($("#tableGrid")) $("#tableGrid").style.display = isConsumption ? "" : "none";
  if ($("#activeTableLabel")) {
    $("#activeTableLabel").textContent = isConsumption
      ? (tables.find((item) => item.id === state.activeTable)?.code || `Mesa ${state.activeTable}`)
      : (state.currentOrderType === "retiro" ? "Pedido retiro" : "Pedido reparto");
  }
}

function activeOrder() {
  if (state.currentOrderType !== "consumo") {
    state.takeawayOrder ||= [];
    return state.takeawayOrder;
  }
  return tables.find((table) => table.id === state.activeTable).order;
}

function orderTotal(order) {
  return order.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderOrder() {
  if (!$("#activeTableLabel") || !$("#orderItems")) return;
  renderOrderMeta();
  const order = activeOrder();
  const table = tables.find((item) => item.id === state.activeTable);
  if (state.currentOrderType === "consumo") $("#activeTableLabel").textContent = table?.code || `Mesa ${state.activeTable}`;
  $("#orderStatus").textContent = order.length ? "Con pedido" : "Abierta";
  $("#orderItems").innerHTML = order.length ? order.map((item, index) => `
    <div class="order-row">
      <span><strong>${item.name}</strong><br><small>${item.note || `${item.qty} x ${money(item.price)}`}</small></span>
      <strong>${money(item.price * item.qty)}</strong>
      <button title="Quitar" data-remove="${index}">−</button>
    </div>
  `).join("") : "<p>No hay productos en esta mesa.</p>";
  $("#orderTotal").textContent = money(orderTotal(order));
  if ($("#payTotal")) $("#payTotal").value = orderTotal(order);
  renderTables();
  renderPosKitchenSummary();
  updatePayments();
}

function renderPosKitchenSummary() {
  if (!$("#posKitchenSummary")) return;
  const active = state.kitchen.filter((ticket) => ["recibido", "preparando", "listo"].includes(ticket.status));
  $("#posKitchenSummary").innerHTML = active.length ? active.map((ticket) => `
    <div class="vehicle-row">
      <span><strong>${ticket.table || ticket.customerName || "Pedido"}</strong><br><small>${ticket.status} · ${ticket.items?.length || 0} productos</small></span>
      <strong>${money(ticket.total || orderTotal(ticket.items || []))}</strong>
    </div>
  `).join("") : "<p>No hay pedidos en preparacion.</p>";
}

function renderPendingPayments() {
  const pending = pendingPaymentOrders();
  const html = pending.length ? pending.map((ticket) => `
    <div class="vehicle-row pending-payment">
      <span><strong>Pedido #${ticket.orderNumber || ticket.id} · ${ticket.type}</strong><br>
      <small>${ticket.customerName || "Cliente"} · ${ticket.customerPhone || "sin celular"} · ${ticket.status}</small></span>
      <strong>${money(ticket.total || orderTotal(ticket.items || []))}</strong>
      <button class="state-button" data-charge-ticket="${ticket.id}" type="button">Cobrar</button>
    </div>
  `).join("") : "<p>No hay retiros ni repartos pendientes de pago.</p>";
  if ($("#posPaymentQueue")) $("#posPaymentQueue").innerHTML = html;
  if ($("#cashierPendingOrders")) $("#cashierPendingOrders").innerHTML = pending.length ? `<strong>Pedidos pendientes de pago</strong>${html}` : "";
}

function startCheckout(ticket) {
  if (!ticket?.items?.length) return toast("El pedido no tiene productos para cobrar.");
  const table = tables.find((item) => item.id === state.activeTable);
  localStorage.setItem("checkoutOrder", JSON.stringify({
    orderId: ticket.id || null,
    tableId: ticket.type === "consumo" ? state.activeTable : null,
    tableCode: ticket.type === "consumo" ? (ticket.table || table?.code || `Mesa ${state.activeTable}`) : `Pedido #${ticket.orderNumber || ticket.id} ${ticket.type}`,
    type: ticket.type || state.currentOrderType,
    customerName: ticket.customerName || "",
    customerPhone: ticket.customerPhone || "",
    items: ticket.items,
    total: ticket.total || orderTotal(ticket.items || []),
    paymentMethod: ticket.paymentMethod || $("#orderPaymentMethod")?.value || ""
  }));
  window.location.href = "index.php?page=caja";
}

function addProduct(productId) {
  if (productId === "promo50") {
    $("#sushiPromoSelect").value = (sushiPromotions.find((promo) => promo.cuts === 50 && promo.choiceEnabled) || sushiPromotions.find((promo) => promo.choiceEnabled))?.id || "";
    renderSushiBuilder();
    $("#sushiBuilder").scrollIntoView({ behavior: "smooth", block: "center" });
    toast("Configura los rolls de la promo a eleccion antes de agregarla.");
    return;
  }
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  if (product.type === "stock" && product.stock <= 0) return toast("Producto sin stock real.");
  if (product.type === "dish" && !product.available) return toast("Plato agotado en carta y POS.");
  if (product.type === "stock") product.stock -= 1;
  const selectedAddons = $$("[data-order-addon]:checked")
    .map((input) => productAddons.find((addon) => Number(addon.id) === Number(input.dataset.orderAddon)))
    .filter(Boolean);
  const addonTotal = product.type === "dish" ? selectedAddons.reduce((sum, addon) => sum + Number(addon.price || 0), 0) : 0;
  const addonNote = selectedAddons.length ? `Agregados: ${selectedAddons.map((addon) => `${addon.name} +${money(addon.price)}`).join(", ")}` : "";
  const existing = activeOrder().find((item) => item.id === product.id && !item.note);
  if (existing && !addonNote) existing.qty += 1;
  else activeOrder().push({ id: product.id, name: product.name, price: product.price + addonTotal, qty: 1, note: addonNote });
  $$("[data-order-addon]").forEach((input) => input.checked = false);
  renderAll();
}

function removeItem(index) {
  if (state.role === "Garzón" && !state.modificationAuthorized) {
    toast("El garzon debe solicitar autorizacion del cajero para modificar.");
    return;
  }
  const [item] = activeOrder().splice(index, 1);
  const product = products.find((p) => p.id === item.id);
  if (product?.type === "stock") product.stock += item.qty;
  renderAll();
}

function renderCashStats() {
  if (!$("#cashStats")) return;
  const total = state.sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const totalTips = state.sales.reduce((sum, sale) => sum + Number(sale.tipAmount || 0), 0);
  $("#cashStats").innerHTML = `
    <div class="stat">Ventas<strong>${state.sales.length}</strong></div>
    <div class="stat">Total diario<strong>${money(total)}</strong></div>
    <div class="stat">Factura electronica<strong>Chile DTE</strong></div>
    <div class="stat">Propinas<strong>${money(totalTips)}</strong></div>`;
  if ($("#salesHistory")) {
    $("#salesHistory").innerHTML = state.sales.map((sale) =>
      `<li>${sale.table || "Venta"} · ${sale.date.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" })} · ${money(sale.total)} · propina ${money(sale.tipAmount || 0)}</li>`
    ).join("");
  }
  if ($("#cashReportStats")) {
    $("#cashReportStats").innerHTML = `
      <div class="stat">Dia<strong>${money(total)}</strong></div>
      <div class="stat">Semana<strong>${money(total)}</strong></div>
      <div class="stat">Mes<strong>${money(total)}</strong></div>
      <div class="stat">Propinas<strong>${money(totalTips)}</strong></div>`;
  }
  if ($("#cashClosureList")) {
    $("#cashClosureList").innerHTML = cashClosures.map((item) => `<li><strong>${item.period}</strong> · ${item.closedAt}<br><small>Ventas ${money(item.totalSales)} · Propinas ${money(item.totalTips)}</small></li>`).join("");
  }
}

function renderSushiBuilder() {
  if (!$("#sushiBuilder")) return;
  const selectablePromos = sushiPromotions.filter((promo) => promo.choiceEnabled);
  const promoSelect = $("#sushiPromoSelect");
  if (promoSelect && !promoSelect.innerHTML) {
    promoSelect.innerHTML = selectablePromos.map((promo) =>
      `<option value="${promo.id}">${promo.name} · ${promo.rolls} roll${promo.rolls > 1 ? "s" : ""} · ${money(promo.price)}</option>`
    ).join("");
  }
  const selectedPromo = selectablePromos.find((promo) => String(promo.id) === promoSelect?.value) || selectablePromos[0] || { rolls: 5 };
  const fields = window.APP_BOOTSTRAP?.sushiOptions || {
    envoltura: ["Panko", "Palta", "Sesamo", "Tempura"],
    proteina: ["Salmon", "Pollo", "Camaron", "Champiñon"],
    queso: ["Con queso", "Sin queso"],
    nori: ["Con nori", "Sin nori"],
    verdura: ["Cebollin", "Pepino", "Palmito", "Solo queso"]
  };
  $("#sushiBuilder").innerHTML = Array.from({ length: selectedPromo.rolls }, (_, rollIndex) => `
    <fieldset class="roll-builder">
      <legend>Roll ${rollIndex + 1} · 10 cortes</legend>
      <div class="builder-grid">
        ${Object.entries(fields).map(([name, options]) => `
          <label>${name}
            <select data-sushi-roll="${rollIndex + 1}" data-sushi="${name}">
              ${options.map((option) => `<option>${option}</option>`).join("")}
            </select>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");
}

function addSushiPromo() {
  const selectedPromo = sushiPromotions.find((promo) => String(promo.id) === $("#sushiPromoSelect").value) || sushiPromotions.find((promo) => promo.choiceEnabled);
  if (!selectedPromo) return toast("No hay promociones a eleccion configuradas.");
  const rolls = Array.from({ length: selectedPromo.rolls }, (_, rollIndex) => {
    const rollNumber = rollIndex + 1;
    const parts = $$(`[data-sushi-roll="${rollNumber}"]`).map((select) => `${select.dataset.sushi}: ${select.value}`);
    return `Roll ${rollNumber}: ${parts.join(", ")}`;
  });
  activeOrder().push({
    id: "promo50",
    name: selectedPromo.name,
    price: selectedPromo.price,
    qty: 1,
    note: `${selectedPromo.rolls} roll${selectedPromo.rolls > 1 ? "s" : ""} de 10 cortes · ${rolls.join(" | ")}`
  });
  renderAll();
}

function sendToKitchen() {
  const order = activeOrder();
  if (!order.length) return toast("Agrega productos antes de enviar a cocina.");
  const orderType = $("#orderType")?.value || "consumo";
  if (orderType !== "consumo" && !$("#customerPhone")?.value.trim()) return toast("Ingresa celular del cliente.");
  if (orderType !== "consumo" && !$("#customerName")?.value.trim()) return toast("Ingresa nombre del cliente.");
  if (orderType === "reparto" && !$("#deliveryAddress")?.value.trim()) return toast("Ingresa direccion de reparto.");
  const table = tables.find((item) => item.id === state.activeTable);
  const tempId = Date.now();
  const tableCode = table?.code || `Mesa ${state.activeTable}`;
  const existingTicket = orderType === "consumo"
    ? state.kitchen.find((item) => item.type === "consumo" && (item.table === tableCode || Number(item.table) === Number(state.activeTable)) && !["entregado", "pagado"].includes(item.status))
    : null;
  const ticketPayload = {
    id: existingTicket?.id || tempId,
    tempId: existingTicket ? existingTicket.tempId : tempId,
    orderNumber: existingTicket?.orderNumber || null,
    table: orderType === "consumo" ? tableCode : null,
    type: orderType,
    customerName: $("#customerName")?.value || "",
    customerPhone: $("#customerPhone")?.value || "",
    address: $("#deliveryAddress")?.value || "",
    paymentMethod: $("#orderPaymentMethod")?.value || "",
    prepMinutes: Number($("#prepMinutes")?.value) || 20,
    total: orderTotal(order),
    items: order.map((item) => ({ ...item })),
    status: "recibido",
    started: existingTicket?.started || Date.now()
  };
  if (existingTicket) {
    Object.assign(existingTicket, ticketPayload);
  } else {
    state.kitchen.unshift(ticketPayload);
  }
  apiPost("kitchen_order", {
    tableId: state.activeTable,
    tableCode,
    orderType,
    customerPhone: $("#customerPhone")?.value || "",
    customerName: $("#customerName")?.value || "",
    deliveryAddress: $("#deliveryAddress")?.value || "",
    paymentMethod: $("#orderPaymentMethod")?.value || "",
    prepMinutes: Number($("#prepMinutes")?.value) || 20,
    total: orderTotal(order),
    items: order
  }).then((data) => {
    const ticket = state.kitchen.find((item) => item.tempId === tempId || item.id === existingTicket?.id);
    if (ticket) {
      ticket.id = data.orderId;
      ticket.orderNumber = data.orderNumber;
    }
    renderAll();
  }).catch((error) => toast(error.message));
  if (orderType === "consumo") {
    toast(`Pedido de mesa ${state.activeTable} enviado a cocina.`);
  } else {
    toast(`Pedido para ${orderType} enviado a cocina.`);
    state.takeawayOrder = [];
  }
  renderAll();
}

function renderKitchen() {
  if (!$("#kitchenBoard")) return;
  $("#kitchenBoard").innerHTML = state.kitchen.length ? state.kitchen.map((ticket) => {
    const minutes = Math.max(1, Math.round((Date.now() - ticket.started) / 60000));
    return `<article class="ticket ${ticket.status}">
      <p class="eyebrow">Mesa ${ticket.table} · ${minutes} min</p>
      <h3>${ticket.status}</h3>
      <ul>${ticket.items.map((item) => `<li>${item.qty} x ${item.name}${item.note ? `<br><small>${item.note}</small>` : ""}</li>`).join("")}</ul>
      <div class="ticket-actions">
        <button class="state-button" data-print-ticket="${ticket.id}" data-print-target="cocina">Imprimir cocina</button>
        <button class="state-button" data-print-ticket="${ticket.id}" data-print-target="barra">Imprimir barra</button>
        ${["recibido", "preparando", "listo", "entregado"].map((status) => `<button class="state-button" data-ticket="${ticket.id}" data-status="${status}">${status}</button>`).join("")}
      </div>
    </article>`;
  }).join("") : "<p>No hay pedidos enviados a cocina.</p>";
  const active = state.kitchen.filter((ticket) => ticket.status !== "entregado");
  if ($("#avgPrep")) $("#avgPrep").textContent = active.length ? Math.round(active.reduce((sum, ticket) => sum + ((Date.now() - ticket.started) / 60000), 0) / active.length) : 0;
}

function playLateAlert() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    window.setTimeout(() => {
      osc.stop();
      ctx.close();
    }, 420);
  } catch {}
}

function renderKitchen() {
  if (!$("#kitchenBoard")) return;
  $("#kitchenBoard").innerHTML = state.kitchen.length ? state.kitchen.map((ticket) => {
    const minutes = Math.max(1, Math.round((Date.now() - ticket.started) / 60000));
    const late = minutes > Number(ticket.prepMinutes || 20) && !["listo", "entregado"].includes(ticket.status);
    return `<article class="ticket ${ticket.status} ${late ? "late" : ""}">
      <p class="eyebrow">${ticket.orderNumber ? `Pedido #${ticket.orderNumber}` : "Pedido"} · ${ticket.type || "consumo"} · ${minutes}/${ticket.prepMinutes || 20} min</p>
      <h3>${ticket.status}</h3>
      <p>${ticket.type === "consumo" ? `Mesa ${ticket.table}` : `${ticket.customerName || "Cliente"} · ${ticket.customerPhone || ""}`}</p>
      <ul>${ticket.items.map((item) => `<li>${item.qty} x ${item.name}${item.note ? `<br><small>${item.note}</small>` : ""}</li>`).join("")}</ul>
      <div class="ticket-actions">
        ${["recibido", "preparando", "listo", "entregado"].map((status) => `<button class="state-button" data-ticket="${ticket.id}" data-status="${status}">${status}</button>`).join("")}
      </div>
    </article>`;
  }).join("") : "<p>No hay pedidos enviados a cocina.</p>";
  if (state.kitchen.some((ticket) => Math.round((Date.now() - ticket.started) / 60000) > Number(ticket.prepMinutes || 20) && !ticket.alerted && !["listo", "entregado"].includes(ticket.status))) {
    state.kitchen.forEach((ticket) => {
      if (Math.round((Date.now() - ticket.started) / 60000) > Number(ticket.prepMinutes || 20)) ticket.alerted = true;
    });
    playLateAlert();
  }
  const active = state.kitchen.filter((ticket) => ticket.status !== "entregado");
  if ($("#avgPrep")) $("#avgPrep").textContent = active.length ? Math.round(active.reduce((sum, ticket) => sum + ((Date.now() - ticket.started) / 60000), 0) / active.length) : 0;
}

function renderDelivery() {
  if (!$("#deliveryBoard")) return;
  const deliveryOrders = state.kitchen.filter((ticket) => ticket.type === "reparto" && ticket.status !== "entregado");
  $("#deliveryBoard").innerHTML = deliveryOrders.length ? deliveryOrders.map((ticket) => {
    const routeStart = ticket.routeStartedAt ? new Date(ticket.routeStartedAt.replace(" ", "T")).getTime() : null;
    const routeMinutes = routeStart ? Math.max(1, Math.round((Date.now() - routeStart) / 60000)) : 0;
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ticket.address || "")}`;
    return `<article class="delivery-card">
      <p class="eyebrow">Pedido #${ticket.orderNumber || ticket.id}</p>
      <h3>${ticket.customerName || "Cliente"} · ${ticket.customerPhone || ""}</h3>
      <p>${ticket.address || "Sin direccion"}</p>
      <p><strong>${money(ticket.total || orderTotal(ticket.items || []))}</strong> · ${ticket.paymentMethod || "medio pendiente"}</p>
      <ul>${ticket.items.map((item) => `<li>${item.qty} x ${item.name}</li>`).join("")}</ul>
      <div class="delivery-actions">
        <a class="button secondary" href="${maps}" target="_blank" rel="noreferrer">Abrir GPS</a>
        <button class="button primary" data-route-start="${ticket.id}" type="button">${routeStart ? `En ruta ${routeMinutes} min` : "Iniciar ruta"}</button>
        <button class="button primary" data-delivery-confirm="${ticket.id}" type="button">Confirmar entrega</button>
      </div>
    </article>`;
  }).join("") : "<p>No hay repartos pendientes.</p>";
}

function updatePayments() {
  if (!$("#payTotal")) return;
  const total = Number($("#payTotal").value) || 0;
  const tipAmount = Number($("#tipAmount")?.value) || 0;
  const grandTotal = total + tipAmount;
  const paid = ["#payCash", "#payDebit", "#payTransfer"].reduce((sum, selector) => sum + (Number($(selector).value) || 0), 0);
  const currency = $("#currencySelect").value;
  const factor = currency === "USD" ? 950 : 1;
  $("#paidAmount").textContent = currency === "USD" ? `US$${(paid / factor).toFixed(2)}` : money(paid);
  if ($("#grandTotalAmount")) $("#grandTotalAmount").textContent = money(grandTotal);
  $("#changeAmount").textContent = paid >= grandTotal ? money(paid - grandTotal) : `Faltan ${money(grandTotal - paid)}`;
}

function closeSale() {
  const total = Number($("#payTotal").value) || 0;
  const tipAmount = Number($("#tipAmount")?.value) || 0;
  const grandTotal = total + tipAmount;
  const paid = ["#payCash", "#payDebit", "#payTransfer"].reduce((sum, selector) => sum + (Number($(selector).value) || 0), 0);
  if (total <= 0) return toast("No hay cuenta para registrar.");
  if (paid < grandTotal) return toast("El pago aun no cubre el total con propina.");
  const table = tables.find((item) => item.id === state.activeTable);
  const checkout = state.checkoutOrder || {};
  apiPost("sale", {
    orderId: checkout.orderId || null,
    tableCode: checkout.tableCode || table?.code || `Mesa ${state.activeTable}`,
    total,
    paid,
    tipAmount,
    tipMethod: $("#tipMethod")?.value || "",
    source: "restaurant",
    currency: $("#currencySelect").value,
    payments: {
      efectivo: Number($("#payCash").value) || 0,
      debito: Number($("#payDebit").value) || 0,
      transferencia: Number($("#payTransfer").value) || 0
    }
  }).catch((error) => toast(error.message));
  state.sales.unshift({ date: new Date(), total, paid, tipAmount, table: checkout.tableCode || state.activeTable, orderId: checkout.orderId || null });
  (checkout.items || []).forEach((item) => {
    const existing = productStats.find((entry) => entry.name === item.name && entry.type === (checkout.type || "consumo"));
    if (existing) {
      existing.qty += Number(item.qty || 1);
      existing.total += Number(item.qty || 1) * Number(item.price || 0);
    } else {
      productStats.push({ name: item.name, type: checkout.type || "consumo", qty: Number(item.qty || 1), total: Number(item.qty || 1) * Number(item.price || 0) });
    }
  });
  if (tipAmount > 0) tips.unshift({ amount: tipAmount, method: $("#tipMethod")?.value || "efectivo", createdAt: new Date().toISOString() });
  const activeTable = tables.find((table) => table.id === state.activeTable);
  if (activeTable && (!checkout.type || checkout.type === "consumo")) activeTable.order = [];
  const tableCode = table?.code || `Mesa ${state.activeTable}`;
  state.kitchen = state.kitchen.filter((ticket) => {
    if (checkout.orderId && Number(ticket.id) === Number(checkout.orderId)) return false;
    return !(ticket.type === "consumo" && (ticket.table === tableCode || Number(ticket.table) === Number(state.activeTable)));
  });
  localStorage.removeItem("checkoutOrder");
  state.checkoutOrder = null;
  $("#payCash").value = 0;
  $("#payDebit").value = 0;
  $("#payTransfer").value = 0;
  toast("Venta registrada y mesa liberada.");
  renderAll();
}

function renderCashStats() {
  if (!$("#cashStats")) return;
  const total = state.sales.reduce((sum, sale) => sum + sale.total, 0);
  $("#cashStats").innerHTML = `
    <div class="stat">Ventas<strong>${state.sales.length}</strong></div>
    <div class="stat">Total diario<strong>${money(total)}</strong></div>
    <div class="stat">Factura electronica<strong>Chile DTE</strong></div>
    <div class="stat">Mercado Pago<strong>Futuro</strong></div>`;
  $("#salesHistory").innerHTML = state.sales.map((sale) =>
    `<li>Mesa ${sale.table} · ${sale.date.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" })} · ${money(sale.total)}</li>`
  ).join("");
}

function renderCashStats() {
  if (!$("#cashStats")) return;
  const total = state.sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const totalTips = state.sales.reduce((sum, sale) => sum + Number(sale.tipAmount || 0), 0);
  $("#cashStats").innerHTML = `
    <div class="stat">Ventas<strong>${state.sales.length}</strong></div>
    <div class="stat">Total diario<strong>${money(total)}</strong></div>
    <div class="stat">Factura electronica<strong>Chile DTE</strong></div>
    <div class="stat">Propinas<strong>${money(totalTips)}</strong></div>`;
  if ($("#salesHistory")) {
    $("#salesHistory").innerHTML = state.sales.map((sale) =>
      `<li>${sale.table || "Venta"} · ${sale.date.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" })} · ${money(sale.total)} · propina ${money(sale.tipAmount || 0)}</li>`
    ).join("");
  }
  const byPeriod = state.sales.reduce((acc, sale) => {
    acc[reportPeriod(sale.date)] += Number(sale.total || 0);
    return acc;
  }, { diario: 0, semanal: 0, mensual: 0 });
  if ($("#cashReportStats")) {
    $("#cashReportStats").innerHTML = `
      <div class="stat">Dia<strong>${money(byPeriod.diario)}</strong></div>
      <div class="stat">Semana<strong>${money(byPeriod.diario + byPeriod.semanal)}</strong></div>
      <div class="stat">Mes<strong>${money(total)}</strong></div>
      <div class="stat">Propinas<strong>${money(totalTips)}</strong></div>`;
  }
  if ($("#cashClosureList")) {
    $("#cashClosureList").innerHTML = cashClosures.map((item) => `<li><strong>${item.period}</strong> · ${item.closedAt}<br><small>Ventas ${money(item.totalSales)} · Propinas ${money(item.totalTips)}</small></li>`).join("");
  }
  renderReports();
  renderPendingPayments();
}

function renderReports() {
  if (!$("#reportBoard")) return;
  const byPeriod = state.sales.reduce((acc, sale) => {
    const period = reportPeriod(sale.date);
    acc[period].orders += 1;
    acc[period].total += Number(sale.total || 0);
    return acc;
  }, {
    diario: { orders: 0, total: 0 },
    semanal: { orders: 0, total: 0 },
    mensual: { orders: 0, total: 0 }
  });
  byPeriod.semanal.orders += byPeriod.diario.orders;
  byPeriod.semanal.total += byPeriod.diario.total;
  byPeriod.mensual.orders = state.sales.length;
  byPeriod.mensual.total = state.sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const byType = productStats.reduce((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + Number(item.qty || 0);
    return acc;
  }, {});
  const maxType = Math.max(...Object.values(byType), 1);
  const topProducts = productStats
    .reduce((acc, item) => {
      const existing = acc.find((entry) => entry.name === item.name);
      if (existing) {
        existing.qty += Number(item.qty || 0);
        existing.total += Number(item.total || 0);
      } else {
        acc.push({ name: item.name, qty: Number(item.qty || 0), total: Number(item.total || 0) });
      }
      return acc;
    }, [])
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 6);
  const maxProduct = Math.max(...topProducts.map((item) => item.qty), 1);
  $("#reportBoard").innerHTML = `
    <article class="report-card wide">
      <p class="eyebrow">Reportes administrador</p>
      <h2>Cierres, recaudacion y consumo</h2>
      <div class="report-kpis">
        ${Object.entries(byPeriod).map(([period, data]) => `<div class="stat"><span>${period}</span><strong>${money(data.total)}</strong><small>${data.orders} pedidos</small></div>`).join("")}
      </div>
    </article>
    <article class="report-card">
      <h3>Consumo por canal</h3>
      ${["consumo", "retiro", "reparto"].map((type) => `
        <div class="chart-row"><span>${type}</span><i style="width:${Math.max(6, ((byType[type] || 0) / maxType) * 100)}%"></i><strong>${byType[type] || 0}</strong></div>
      `).join("")}
    </article>
    <article class="report-card">
      <h3>Productos mas pedidos</h3>
      ${topProducts.length ? topProducts.map((item) => `
        <div class="chart-row hot"><span>${item.name}</span><i style="width:${Math.max(8, (item.qty / maxProduct) * 100)}%"></i><strong>${item.qty}</strong></div>
      `).join("") : "<p>Los productos apareceran cuando se registren ventas pagadas desde pedidos.</p>"}
    </article>
    <article class="report-card wide">
      <h3>Cierres recientes</h3>
      <div class="closure-strip">${cashClosures.slice(0, 8).map((item) => `<span><strong>${item.period}</strong>${money(item.totalSales)}<small>${item.closedAt}</small></span>`).join("") || "<p>Sin cierres registrados.</p>"}</div>
    </article>`;
}

function renderInventory() {
  if (!$("#inventoryGrid")) return;
  $("#inventoryGrid").innerHTML = products.map((product) => `
    <article class="inventory-card">
      <header>
        <h3>${product.name}</h3>
        <span>${product.type === "stock" ? "Stock real" : "Disponibilidad"}</span>
      </header>
      ${product.imagePath ? `<img class="inventory-thumb" src="${product.imagePath}" alt="">` : ""}
      ${product.type === "stock"
        ? `<p class="${product.stock < 8 ? "stock-low" : ""}">${product.stock} unidades</p><button class="button secondary" data-restock="${product.id}">+10 stock</button>`
        : `<label class="toggle-row"><input type="checkbox" data-available="${product.id}" ${product.available ? "checked" : ""}> Visible como disponible</label>`}
      <form class="form-grid product-edit-form" data-product-edit="${product.id}">
        <label>Nombre <input name="name" value="${product.name}" required></label>
        <label>Categoria <select name="category">${categoryTree.map((category) => `<option ${category.name === product.category ? "selected" : ""}>${category.name}</option>`).join("")}</select></label>
        <label>Precio <input name="price" type="number" value="${product.price}" min="0"></label>
        <label>Stock <input name="stock" type="number" value="${product.stock || 0}" min="0"></label>
        <label>Disponible <input name="available" type="checkbox" value="1" ${product.available ? "checked" : ""}></label>
        <label>Imagen JPG/PNG <input name="image" type="file" accept="image/jpeg,image/png"></label>
        <label>Descripcion <input name="description" value="${product.description || ""}"></label>
        <button class="button secondary" type="submit">Actualizar</button>
      </form>
    </article>
  `).join("");
}

function renderParking() {
  if (!$("#parkingEnabled") || !$("#parkingMap")) return;
  const enabled = $("#parkingEnabled").checked;
  const rate = Number($("#parkingRate").value) || 0;
  const minutes = Number($("#parkingMinutes").value) || 0;
  const shape = $("#parkingShape").value;
  parkingSpotCount = Number($("#parkingSpots")?.value) || parkingSpotCount || 20;
  const activeEvents = parkingEvents.filter((event) => !event.exitAt);
  const busySpots = new Set(activeEvents.map((event) => event.spotCode));
  $("#parkingCost").textContent = enabled ? money((rate / 60) * minutes) : "Modulo desactivado";
  $("#parkingMap").className = `parking-map ${shape}`;
  $("#parkingMap").innerHTML = enabled
    ? Array.from({ length: parkingSpotCount }, (_, index) => {
      const code = `C${index + 1}`;
      const event = activeEvents.find((item) => item.spotCode === code);
      const selected = $("#parkingSpotSelect")?.value === code;
      return `<button class="spot ${busySpots.has(code) ? "busy" : ""} ${selected ? "selected" : ""}" data-parking-spot="${code}" ${busySpots.has(code) ? "disabled" : ""} type="button"><strong>${code}</strong>${event ? `<small>${event.plate}</small>` : "<small>Libre</small>"}</button>`;
    }).join("")
    : `<p>El administrador desactivo el estacionamiento para este restaurante.</p>`;
  $$("#parkingEntryForm input, #parkingEntryForm select, #parkingEntryForm button").forEach((field) => {
    field.disabled = !enabled;
  });
  renderParkingSpotOptions();
  renderParkingEvents();
}

function renderParkingSpotOptions() {
  const select = $("#parkingSpotSelect");
  if (!select) return;
  const busySpots = new Set(parkingEvents.filter((event) => !event.exitAt).map((event) => event.spotCode));
  if (!select.value || busySpots.has(select.value)) {
    const freeSpot = Array.from({ length: parkingSpotCount }, (_, index) => `C${index + 1}`).find((code) => !busySpots.has(code));
    select.value = freeSpot || "";
  }
  if ($("#selectedParkingSpot")) $("#selectedParkingSpot").textContent = select.value || "Sin calzos libres";
}

function parkingMinutes(event) {
  const start = new Date(event.entryAt.replace(" ", "T"));
  const end = event.exitAt ? new Date(event.exitAt.replace(" ", "T")) : new Date();
  return Math.max(1, Math.ceil((end - start) / 60000));
}

function parkingChargePreview(event) {
  if (event.customerType === "cliente") return 0;
  const rate = Number($("#parkingRate")?.value) || window.APP_BOOTSTRAP?.parking?.hourlyRate || 0;
  return Math.ceil((rate / 60) * parkingMinutes(event));
}

function renderParkingEvents() {
  if ($("#parkingActiveList")) {
    const active = parkingEvents.filter((event) => !event.exitAt);
    $("#parkingActiveList").innerHTML = active.length ? active.map((event) => `
      <div class="vehicle-row">
        <span>
          <strong>${event.plate}</strong> · ${event.spotCode}<br>
          <small>${event.type || "Vehiculo"} ${event.model || ""} ${event.color || ""} · ${event.customerType} · ${parkingMinutes(event)} min</small>
        </span>
        <span>
          <strong>${money(parkingChargePreview(event))}</strong>
          <button class="button secondary" data-parking-exit="${event.id}" type="button">Cobrar salida</button>
        </span>
      </div>
    `).join("") : "<p>No hay vehiculos ingresados.</p>";
  }

  if ($("#parkingHistory")) {
    $("#parkingHistory").innerHTML = parkingEvents.length ? parkingEvents.map((event) => `
      <div class="vehicle-row">
        <span>
          <strong>${event.plate}</strong> · ${event.spotCode} · ${event.customerType}<br>
          <small>${event.type || "Sin tipo"} · ${event.model || "Sin modelo"} · ${event.color || "Sin color"}</small>
        </span>
        <span>
          <small>Ingreso: ${event.entryAt}<br>Salida: ${event.exitAt || "Activo"}</small><br>
          <strong>${money(event.exitAt ? event.chargedAmount : parkingChargePreview(event))}</strong>
        </span>
      </div>
    `).join("") : "<p>No hay historial de patentes.</p>";
  }
}

function renderWorkers() {
  if (!$("#workersGrid")) return;
  const today = new Date().getDay();
  $("#workersGrid").innerHTML = workers.map((worker) => {
    const todaySchedule = workerSchedules(worker).find((item) => item.weekday === today);
    const scheduledText = todaySchedule?.enabled ? `${todaySchedule.start} a ${todaySchedule.end}` : "Libre hoy";
    const [inHour, inMinute] = worker.in.split(":").map(Number);
    const [outHour, outMinute] = worker.out.split(":").map(Number);
    const hours = Math.max(0, ((outHour * 60 + outMinute) - (inHour * 60 + inMinute)) / 60);
    return `<article class="worker-card">
      <header><h3>${worker.name}</h3><span>${worker.role}</span></header>
      <p>Turno ${worker.in} a ${worker.out} · ${hours.toFixed(1)} horas</p>
      <p>${worker.near ? "✓ Ubicacion cercana validada" : "× Fuera del radio del local"}</p>
      <p>${worker.contractType === "con_contrato" ? "Con contrato" : "Sin contrato"} · pago ${worker.payFrequency || "semanal"}</p>
      <strong>Salario aprox. ${money(worker.contractType === "con_contrato" && worker.monthlySalary ? worker.monthlySalary : hours * worker.rate)}</strong>
    </article>`;
  }).join("");
  renderManualShiftOptions();
  renderPayroll();
}

function renderManualShiftOptions() {
  if (!$("#manualShiftWorker")) return;
  $("#manualShiftWorker").innerHTML = workers.map((worker) => `<option value="${worker.id}">${worker.name} · ${worker.role}</option>`).join("");
  if ($("#payrollWorkerSelect")) $("#payrollWorkerSelect").innerHTML = workers.map((worker) => `<option value="${worker.id}">${worker.name} · ${worker.role}</option>`).join("");
}

function payrollFor(worker) {
  const workedDays = worker.workedDays || 0;
  const gross = worker.contractType === "con_contrato" && worker.monthlySalary
    ? Number(worker.monthlySalary)
    : workedDays * 8 * Number(worker.rate || 0);
  const pension = worker.contractType === "con_contrato" ? Math.round(gross * 0.10) : 0;
  const health = worker.contractType === "con_contrato" ? Math.round(gross * 0.07) : 0;
  const unemployment = worker.contractType === "con_contrato" ? Math.round(gross * 0.006) : 0;
  return { gross, pension, health, unemployment, net: gross - pension - health - unemployment };
}

function renderPayroll() {
  if (!$("#payrollList")) return;
  const totals = workers.reduce((acc, worker) => {
    const pay = payrollFor(worker);
    acc.gross += pay.gross;
    acc.net += pay.net;
    return acc;
  }, { gross: 0, net: 0 });
  if ($("#payrollStats")) {
    $("#payrollStats").innerHTML = `
      <div class="stat">Trabajadores<strong>${workers.length}</strong></div>
      <div class="stat">Bruto estimado<strong>${money(totals.gross)}</strong></div>
      <div class="stat">Liquido estimado<strong>${money(totals.net)}</strong></div>
      <div class="stat">Base legal<strong>AFP 10% · Salud 7%</strong></div>`;
  }
  $("#payrollList").innerHTML = workers.map((worker) => {
    const pay = payrollFor(worker);
    return `<div class="payroll-row">
      <span><strong>${worker.name}</strong><br><small>${worker.role} · ${worker.workedDays || 0} dias · ${worker.manualDays || 0} manuales</small></span>
      <span><small>Desc. ${money(pay.pension + pay.health + pay.unemployment)}</small><br><strong>${money(pay.net)}</strong></span>
    </div>`;
  }).join("");
}

function renderAnnouncements() {
  const publicList = $("#publicAnnouncements");
  if (publicList) {
    publicList.innerHTML = announcements.length ? announcements.map((item) => `
      <article class="news-card">
        ${item.mediaUrl ? (item.mediaType === "video" ? `<video src="${item.mediaUrl}" controls></video>` : `<img src="${item.mediaUrl}" alt="">`) : ""}
        <div><strong>${item.title}</strong><p>${item.body || ""}</p></div>
      </article>
    `).join("") : `<article class="news-card empty"><div><strong>Proximas novedades</strong><p>El administrador puede publicar eventos, fotos y videos desde el sistema.</p></div></article>`;
  }
  if ($("#announcementAdminList")) {
    $("#announcementAdminList").innerHTML = announcements.map((item) => `
      <form class="category-row" data-announcement-edit="${item.id}">
        <span><strong>${item.title}</strong><br><small>${item.mediaType} · ${item.active ? "Activo" : "Oculto"}</small></span>
        <input name="title" value="${item.title}">
        <input name="body" value="${item.body || ""}">
        <label class="check-row"><input name="active" type="checkbox" value="1" ${item.active ? "checked" : ""}> Activo</label>
        <button class="state-button" type="submit">Actualizar</button>
        <button class="state-button" data-announcement-delete="${item.id}" type="button">Eliminar</button>
      </form>
    `).join("");
  }
}

function renderExpenses() {
  if ($("#expenseStats")) {
    const monthly = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const salesTotal = state.sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
    $("#expenseStats").innerHTML = `
      <div class="stat">Gastos cargados<strong>${money(monthly)}</strong></div>
      <div class="stat">Ventas sesion<strong>${money(salesTotal)}</strong></div>
      <div class="stat">Resultado vista<strong>${money(salesTotal - monthly)}</strong></div>
      <div class="stat">Registros<strong>${expenses.length}</strong></div>`;
  }
  if ($("#expenseList")) {
    $("#expenseList").innerHTML = expenses.map((item) => `<li><strong>${item.category}</strong> · ${item.description}<br><small>${item.date} · ${money(item.amount)}</small></li>`).join("");
  }
}

function renderSupplierDocuments() {
  if (!$("#supplierList")) return;
  $("#supplierList").innerHTML = supplierDocuments.map((item) =>
    `<li><strong>${item.supplier}</strong> · ${item.documentType} ${item.documentNumber || ""}<br><small>${item.date} · ${money(item.amount)}</small></li>`
  ).join("");
}

function renderAdminVisualStats() {
  if (!$("#adminVisualStats")) return;
  const salesTotal = state.sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const expenseTotal = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const stockProducts = products.filter((item) => item.type === "stock").length;
  const dishes = products.length - stockProducts;
  const max = Math.max(salesTotal, expenseTotal, products.length, workers.length, 1);
  $("#adminVisualStats").innerHTML = [
    ["Ventas sesion", salesTotal, money(salesTotal)],
    ["Gastos", expenseTotal, money(expenseTotal)],
    ["Productos", products.length, products.length],
    ["Platos", dishes, dishes],
    ["Trabajadores", workers.length, workers.length],
  ].map(([label, value, text]) => `
    <div class="visual-stat">
      <span>${label}</span><strong>${text}</strong>
      <i style="width:${Math.max(8, (Number(value) / max) * 100)}%"></i>
    </div>
  `).join("");
}

function renderSchema() {
  if (!$("#schemaList")) return;
  $("#schemaList").innerHTML = schema.map((table) => `<span>${table}</span>`).join("");
}

function renderUsers() {
  const roleSelect = $("#newUserRole");
  if (roleSelect) {
    const allowedRoles = Object.keys(roles).filter((role) => state.currentUser?.role === "Administrador" || role !== "Administrador");
    roleSelect.innerHTML = allowedRoles.map((role) => `<option>${role}</option>`).join("");
  }
  if ($("#newWorkerRole")) {
    $("#newWorkerRole").innerHTML = workerRoles.map((role) => `<option>${role}</option>`).join("");
  }
  const list = $("#userList");
  if (list) {
    list.innerHTML = users.map((user) =>
      `<li><strong>${user.name}</strong> · ${user.email}<br><small>${user.role} · ${user.active ? "Activo" : "Inactivo"}</small></li>`
    ).join("");
  }
  renderWorkerAdminList();
}

function renderWorkerAdminList() {
  if (!$("#workerAdminList")) return;
  $("#workerAdminList").innerHTML = workers.map((worker) => {
    const history = (worker.history || []).slice(0, 2).map((item) =>
      `<small>${item.changedAt}: ${item.oldContractType || "-"} a ${item.newContractType || "-"} (${money(item.oldMonthlySalary || item.oldDailyRate)} a ${money(item.newMonthlySalary || item.newDailyRate)})</small>`
    ).join("<br>");
    return `<form class="worker-edit-form form-grid" data-worker-edit="${worker.id}">
      <h3>${worker.name}</h3>
      <label>Activo <input name="active" type="checkbox" value="1" ${worker.active ? "checked" : ""}></label>
      <label>Nombre <input name="name" value="${worker.name}" required></label>
      <label>Rol <select name="role">${workerRoles.map((role) => `<option ${role === worker.role ? "selected" : ""}>${role}</option>`).join("")}</select></label>
      <label>Contrato <select name="contractType">
        <option value="sin_contrato" ${worker.contractType === "sin_contrato" ? "selected" : ""}>Sin contrato</option>
        <option value="con_contrato" ${worker.contractType === "con_contrato" ? "selected" : ""}>Con contrato</option>
      </select></label>
      <label>Pago <select name="payFrequency">
        ${["semanal", "quincenal", "mensual"].map((value) => `<option value="${value}" ${value === worker.payFrequency ? "selected" : ""}>${value}</option>`).join("")}
      </select></label>
      <label>Valor hora <input name="hourlyRate" type="number" value="${worker.rate || 0}"></label>
      <label>Valor dia <input name="dailyRate" type="number" value="${worker.dailyRate || 0}"></label>
      <label>Hora extra <input name="overtimeRate" type="number" value="${worker.overtimeRate || 0}"></label>
      <label>Sueldo mensual <input name="monthlySalary" type="number" value="${worker.monthlySalary || 0}"></label>
      <label>Nota cambio <input name="note" placeholder="Motivo de modificacion"></label>
      <button class="button primary" type="submit">Actualizar trabajador</button>
      <p>${history || "Sin cambios de contrato registrados."}</p>
    </form>`;
  }).join("");
}

function renderUsers() {
  const roleSelect = $("#newUserRole");
  if (roleSelect) {
    const allowedRoles = Object.keys(roles).filter((role) => state.currentUser?.role === "Administrador" || role !== "Administrador");
    roleSelect.innerHTML = allowedRoles.map((role) => `<option>${role}</option>`).join("");
  }
  if ($("#newWorkerRole")) {
    $("#newWorkerRole").innerHTML = workerRoles.map((role) => `<option>${role}</option>`).join("");
  }
  const list = $("#userList");
  if (list) {
    const query = ($("#userSearch")?.value || "").trim().toLowerCase();
    const visibleUsers = query.length < 2 ? [] : users.filter((user) =>
      `${user.name} ${user.email} ${user.role} ${user.workerRole || ""}`.toLowerCase().includes(query)
    );
    list.innerHTML = visibleUsers.length ? visibleUsers.map((user) =>
      `<li><strong>${user.name}</strong> · ${user.email}<br><small>${user.role} · ${user.active ? "Activo" : "Inactivo"}</small></li>`
    ).join("") : `<li>Busca por nombre, correo o rol para cargar usuarios.</li>`;
  }
  renderWorkerAdminList();
}

function workerSchedules(worker) {
  const schedules = Array.isArray(worker.schedules) ? worker.schedules : [];
  return weekdayLabels.map((label, weekday) => {
    const existing = schedules.find((item) => Number(item.weekday) === weekday);
    return {
      weekday,
      label,
      enabled: existing ? existing.enabled : ![0].includes(weekday),
      start: existing?.start || worker.in || "09:00",
      end: existing?.end || worker.out || "18:00"
    };
  });
}

function scheduleEditor(worker) {
  return `<div class="schedule-editor">
    <strong>Turnos asignados modificables</strong>
    ${workerSchedules(worker).map((item) => `
      <div class="schedule-row" data-schedule-row="${item.weekday}">
        <label class="check-row"><input name="scheduleEnabled${item.weekday}" type="checkbox" value="1" ${item.enabled ? "checked" : ""}> ${item.label}</label>
        <input name="scheduleStart${item.weekday}" type="time" value="${item.start}">
        <input name="scheduleEnd${item.weekday}" type="time" value="${item.end}">
      </div>
    `).join("")}
  </div>`;
}

function scheduledTodayText(worker) {
  const today = new Date().getDay();
  const todaySchedule = workerSchedules(worker).find((item) => item.weekday === today);
  return todaySchedule?.enabled ? `${todaySchedule.start} a ${todaySchedule.end}` : "Libre hoy";
}

function renderWorkerAdminList() {
  if (!$("#workerAdminList")) return;
  const query = ($("#userSearch")?.value || "").trim().toLowerCase();
  const visibleWorkers = query.length < 2
    ? workers
    : workers.filter((worker) => `${worker.name} ${worker.role}`.toLowerCase().includes(query));
  $("#workerAdminList").innerHTML = visibleWorkers.map((worker) => {
    const history = (worker.history || []).slice(0, 2).map((item) =>
      `<small>${item.changedAt}: ${item.oldContractType || "-"} a ${item.newContractType || "-"} (${money(item.oldMonthlySalary || item.oldDailyRate)} a ${money(item.newMonthlySalary || item.newDailyRate)})</small>`
    ).join("<br>");
    return `<form class="worker-edit-form form-grid" data-worker-edit="${worker.id}">
      <h3>${worker.name}</h3>
      <label>Activo <input name="active" type="checkbox" value="1" ${worker.active ? "checked" : ""}></label>
      <label>Nombre <input name="name" value="${worker.name}" required></label>
      <label>Rol <select name="role">${workerRoles.map((role) => `<option ${role === worker.role ? "selected" : ""}>${role}</option>`).join("")}</select></label>
      <label>Contrato <select name="contractType">
        <option value="sin_contrato" ${worker.contractType === "sin_contrato" ? "selected" : ""}>Sin contrato</option>
        <option value="con_contrato" ${worker.contractType === "con_contrato" ? "selected" : ""}>Con contrato</option>
      </select></label>
      <label>Pago <select name="payFrequency">
        ${["semanal", "quincenal", "mensual"].map((value) => `<option value="${value}" ${value === worker.payFrequency ? "selected" : ""}>${value}</option>`).join("")}
      </select></label>
      <label>Valor hora <input name="hourlyRate" type="number" value="${worker.rate || 0}"></label>
      <label>Valor dia <input name="dailyRate" type="number" value="${worker.dailyRate || 0}"></label>
      <label>Hora extra <input name="overtimeRate" type="number" value="${worker.overtimeRate || 0}"></label>
      <label>Sueldo mensual <input name="monthlySalary" type="number" value="${worker.monthlySalary || 0}"></label>
      <label>Nota cambio <input name="note" placeholder="Motivo de modificacion"></label>
      ${scheduleEditor(worker)}
      <button class="button primary" type="submit">Actualizar trabajador</button>
      <p>${history || "Sin cambios de contrato registrados."}</p>
    </form>`;
  }).join("") || `<p>No hay trabajadores que coincidan con la busqueda.</p>`;
}

function renderPrinterConfig() {
  if (!$("#printerConfigList")) return;
  const labels = { cocina: "Cocina", caja: "Caja", barra: "Barra", garzon: "Garzon" };
  $("#printerConfigList").innerHTML = printers.map((printer) => `
    <form class="printer-form form-grid" data-printer-target="${printer.target}">
      <h3>${labels[printer.target] || printer.target}</h3>
      <label>Activa <input name="enabled" type="checkbox" value="1" ${printer.enabled ? "checked" : ""}></label>
      <label>Nombre <input name="name" value="${printer.name}" required></label>
      <label>Conexion
        <select name="connectionType">
          <option value="ip" ${printer.connectionType === "ip" ? "selected" : ""}>IP fija / red</option>
          <option value="bluetooth" ${printer.connectionType === "bluetooth" ? "selected" : ""}>Bluetooth</option>
        </select>
      </label>
      <label>Puerto, IP o nombre BT <input name="address" value="${printer.address}" placeholder="192.168.1.40:9100 o BT-IMPRESORA"></label>
      <button class="button secondary" type="submit">Guardar impresora</button>
    </form>
  `).join("");
}

function renderOperationalAdmin() {
  if ($("#addonAdminList")) {
    $("#addonAdminList").innerHTML = productAddons.map((addon) =>
      `<div class="category-row"><span><strong>${addon.name}</strong><br><small>Adicional de plato</small></span><strong>${money(addon.price)}</strong></div>`
    ).join("") || "<p>No hay adicionales definidos.</p>";
  }
  if ($("#sushiOptionAdminList")) {
    const rows = Object.entries(window.APP_BOOTSTRAP?.sushiOptions || {}).flatMap(([group, options]) =>
      options.map((option) => ({ group, ...option }))
    );
    $("#sushiOptionAdminList").innerHTML = rows.map((option) => `
      <form class="category-row" data-sushi-option-price="${option.id}">
        <span><strong>${option.name}</strong><br><small>${option.group}</small></span>
        <input name="price" type="number" min="0" value="${option.extraPrice || 0}">
        <button class="state-button" type="submit">Guardar</button>
      </form>
    `).join("") || "<p>No hay opciones de cortes configuradas.</p>";
  }
  if ($("#tipRuleList")) {
    $("#tipRuleList").innerHTML = tipRules.map((rule) => `
      <form class="category-row" data-tip-rule="${rule.role}">
        <span><strong>${rule.role}</strong><br><small>Liquidacion ${rule.payFrequency}</small></span>
        <input name="percentage" type="number" min="0" max="100" value="${rule.percentage}">
        <select name="payFrequency">
          ${["diario", "semanal", "quincenal", "mensual"].map((value) => `<option value="${value}" ${value === rule.payFrequency ? "selected" : ""}>${value}</option>`).join("")}
        </select>
        <button class="state-button" type="submit">Guardar</button>
      </form>
    `).join("");
  }
}

function renderTipAndAttendanceStats() {
  if ($("#tipStats")) {
    const total = tips.reduce((sum, tip) => sum + Number(tip.amount || 0), 0);
    const byMethod = tips.reduce((acc, tip) => {
      acc[tip.method || "sin medio"] = (acc[tip.method || "sin medio"] || 0) + Number(tip.amount || 0);
      return acc;
    }, {});
    $("#tipStats").innerHTML = `
      <div class="stat">Propinas total<strong>${money(total)}</strong></div>
      <div class="stat">Efectivo<strong>${money(byMethod.efectivo || 0)}</strong></div>
      <div class="stat">Debito<strong>${money(byMethod.debito || 0)}</strong></div>
      <div class="stat">Transferencia<strong>${money(byMethod.transferencia || 0)}</strong></div>`;
  }
  if ($("#attendanceStats")) {
    const today = new Date().toISOString().slice(0, 10);
    const todayPunches = attendance.filter((item) => item.date === today);
    const workersWithIn = new Set(todayPunches.filter((item) => item.type === "in").map((item) => item.workerId));
    const missing = workers.filter((worker) => worker.active !== false && !workersWithIn.has(worker.id)).length;
    $("#attendanceStats").innerHTML = `
      <div class="stat">Marcajes hoy<strong>${todayPunches.length}</strong></div>
      <div class="stat">Ingresos hoy<strong>${workersWithIn.size}</strong></div>
      <div class="stat">Faltas posibles<strong>${missing}</strong></div>
      <div class="stat">Historial<strong>${attendance.length}</strong></div>`;
  }
  if ($("#workerPunchList")) {
    const worker = currentWorker();
    const punches = worker ? attendance.filter((item) => Number(item.workerId) === Number(worker.id)).slice(0, 6) : [];
    $("#workerPunchList").innerHTML = punches.map((item) => `<div class="payroll-row"><span>${item.type === "in" ? "Ingreso" : "Salida"}<br><small>${item.at}</small></span></div>`).join("");
  }
}

function stars(value) {
  return "★".repeat(Number(value) || 0) + "☆".repeat(5 - (Number(value) || 0));
}

function renderPublicExperience() {
  const days = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"];
  if ($("#publicHours")) {
    $("#publicHours").innerHTML = businessHours.map((item) =>
      `<div class="payroll-row"><span><strong>${days[item.weekday]}</strong></span><span>${item.enabled ? `${item.open} a ${item.close}` : "Cerrado"}</span></div>`
    ).join("");
  }
  if ($("#businessHoursAdmin")) {
    $("#businessHoursAdmin").innerHTML = businessHours.map((item) => `
      <form class="category-row" data-business-hour="${item.weekday}">
        <span><strong>${days[item.weekday]}</strong></span>
        <label class="check-row"><input name="enabled" type="checkbox" value="1" ${item.enabled ? "checked" : ""}> Trabaja</label>
        <input name="open" type="time" value="${item.open}">
        <input name="close" type="time" value="${item.close}">
        <button class="state-button" type="submit">Guardar</button>
      </form>
    `).join("");
  }
  if ($("#publicReviews")) {
    const approved = reviews.filter((item) => item.approved);
    $("#publicReviews").innerHTML = approved.length ? approved.map((item) => `
      <article class="news-card empty"><div><strong>${item.name} · ${stars(item.rating)}</strong><p>${item.comment || ""}</p><small>Ambiente ${item.ambiente}/5 · Comida ${item.comida}/5 · Demora ${item.demora}/5 · Atencion ${item.atencion}/5</small></div></article>
    `).join("") : `<article class="news-card empty"><div><strong>Primeras calificaciones</strong><p>Se visible cuando un cliente deje su comentario.</p></div></article>`;
  }
  if ($("#reviewAdminList")) {
    $("#reviewAdminList").innerHTML = reviews.map((item) => `
      <div class="category-row">
        <span><strong>${item.name} · ${stars(item.rating)}</strong><br><small>${item.comment || ""}</small></span>
        <button class="state-button" data-review-approve="${item.id}" data-approved="${item.approved ? 0 : 1}" type="button">${item.approved ? "Ocultar" : "Aprobar"}</button>
      </div>
    `).join("") || "<p>No hay comentarios.</p>";
  }
}

function currentTicketFromOrder(target = "garzon") {
  const order = target === "caja" && state.checkoutOrder?.items?.length ? state.checkoutOrder.items : activeOrder();
  const table = tables.find((item) => item.id === state.activeTable);
  return {
    id: Date.now(),
    orderNumber: "",
    table: state.checkoutOrder?.tableCode || (state.currentOrderType === "consumo" ? (table?.code || `Mesa ${state.activeTable}`) : (state.currentOrderType === "retiro" ? "Retiro" : "Reparto")),
    type: state.currentOrderType,
    customerName: $("#customerName")?.value || "",
    customerPhone: $("#customerPhone")?.value || "",
    address: $("#deliveryAddress")?.value || "",
    paymentMethod: $("#orderPaymentMethod")?.value || "",
    total: target === "caja" ? Number($("#payTotal")?.value || orderTotal(order)) : orderTotal(order),
    tipAmount: target === "caja" ? Number($("#tipAmount")?.value || 0) : 0,
    items: order.map((item) => ({ ...item })),
    target
  };
}

function printComanda(target, ticket = currentTicketFromOrder(target)) {
  if (!ticket.items?.length) return toast("No hay productos para imprimir.");
  const printer = printers.find((item) => item.target === target);
  const label = { cocina: "COCINA", caja: "CAJA", barra: "BARRA", garzon: "GARZON" }[target] || target.toUpperCase();
  const issuedAt = new Date().toLocaleString("es-CL", { dateStyle: "short", timeStyle: "short" });
  const rows = ticket.items.map((item) => `
    <tr>
      <td>${item.qty}</td>
      <td>${item.name}${item.note ? `<small>${item.note}</small>` : ""}</td>
      <td>${money(item.price * item.qty)}</td>
    </tr>
  `).join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Comanda ${label}</title>
    <style>
      @page { size: 80mm auto; margin: 3mm; }
      * { box-sizing: border-box; }
      body { width: 72mm; margin: 0 auto; font: 12px/1.25 Arial, sans-serif; color: #111; }
      h1, h2, p { margin: 0 0 5px; }
      h1 { font-size: 16px; text-align: center; }
      h2 { font-size: 13px; text-align: center; border: 1px solid #111; padding: 4px; }
      .meta { border-top: 1px dashed #111; border-bottom: 1px dashed #111; padding: 5px 0; margin: 6px 0; }
      table { width: 100%; border-collapse: collapse; }
      td { vertical-align: top; padding: 4px 0; border-bottom: 1px dotted #aaa; }
      td:first-child { width: 9mm; font-weight: 700; }
      td:last-child { width: 18mm; text-align: right; }
      small { display: block; margin-top: 2px; font-size: 10px; }
      .total { display: flex; justify-content: space-between; margin-top: 8px; padding-top: 6px; border-top: 1px solid #111; font-size: 14px; font-weight: 700; }
      .printer { margin-top: 8px; font-size: 10px; text-align: center; }
    </style></head><body>
      <h1>${state.content.name}</h1>
      <p style="text-align:center">${state.content.address || ""}</p>
      <p style="text-align:center">${state.content.company_run || ""} ${state.content.company_business_type || ""}</p>
      <h2>COMANDA ${label}</h2>
      <div class="meta">
        <p><strong>${ticket.table || "Pedido"}</strong> ${ticket.orderNumber ? `#${ticket.orderNumber}` : ""}</p>
        <p>${issuedAt}</p>
        ${ticket.customerName ? `<p>${ticket.customerName} ${ticket.customerPhone || ""}</p>` : ""}
        ${ticket.address ? `<p>${ticket.address}</p>` : ""}
      </div>
      <table>${rows}</table>
      ${target === "caja" ? "<h2>BOLETA</h2>" : ""}
      <div class="total"><span>Total productos</span><span>${money(ticket.total || orderTotal(ticket.items))}</span></div>
      ${ticket.tipAmount ? `<div class="total"><span>Propina</span><span>${money(ticket.tipAmount)}</span></div><div class="total"><span>Total boleta</span><span>${money((ticket.total || 0) + ticket.tipAmount)}</span></div>` : ""}
      <p class="printer">${printer?.enabled ? `${printer.name} · ${printer.connectionType} · ${printer.address}` : "Impresora no configurada o desactivada"}</p>
    </body></html>`;
  const win = window.open("", "_blank", "width=360,height=640");
  if (!win) return toast("Permite ventanas emergentes para imprimir.");
  win.document.write(html);
  win.document.close();
  win.focus();
  win.print();
}

function applyBootstrapControls() {
  const parking = window.APP_BOOTSTRAP?.parking;
  const today = new Date().toISOString().slice(0, 10);
  $$('input[type="date"]').forEach((input) => {
    if (!input.value) input.value = today;
  });
  if (!parking || !$("#parkingEnabled")) return;
  $("#parkingEnabled").checked = parking.enabled;
  $("#parkingRate").value = parking.hourlyRate;
  $("#parkingShape").value = parking.shape;
  $("#parkingPlace").value = parking.location;
  if ($("#parkingSpots")) $("#parkingSpots").value = parking.spots || 20;
}

function loadCheckoutOrder() {
  if (!$("#cashierOrderDetail")) return;
  try {
    state.checkoutOrder = JSON.parse(localStorage.getItem("checkoutOrder") || "null");
  } catch {
    state.checkoutOrder = null;
  }
  if (!state.checkoutOrder?.items?.length) {
    $("#cashierOrderDetail").innerHTML = "<p>No hay pedido enviado desde POS.</p>";
    return;
  }
  state.activeTable = Number(state.checkoutOrder.tableId || state.activeTable);
  $("#payTotal").value = state.checkoutOrder.total || orderTotal(state.checkoutOrder.items);
  $("#tipAmount").value = Math.round((Number($("#payTotal").value) || 0) * ((Number($("#tipPercent")?.value) || 0) / 100));
  $("#cashierOrderDetail").innerHTML = `
    <div class="selected-spot-box">
      <strong>${state.checkoutOrder.tableCode || "Pedido seleccionado"}</strong>
      <span>${state.checkoutOrder.customerName || ""} ${state.checkoutOrder.customerPhone || ""}</span>
    </div>
  ` + state.checkoutOrder.items.map((item) => `
    <div class="order-row">
      <span><strong>${item.name}</strong><br><small>${item.note || `${item.qty} x ${money(item.price)}`}</small></span>
      <strong>${money(item.price * item.qty)}</strong>
    </div>
  `).join("");
  renderPendingPayments();
  updatePayments();
}

function renderReservations() {
  if (!$("#reservationList")) return;
  if (!state.currentUser) {
    $("#reservationList").innerHTML = "";
    return;
  }
  $("#reservationList").innerHTML = state.reservations.map((item) =>
    `<li>${item.name} · ${item.people} personas · ${item.date} ${item.time}</li>`
  ).join("");
}

function renderAll() {
  renderContent();
  renderCategories();
  renderCategoryControls();
  renderMenu();
  renderPromos();
  renderRoles();
  renderProducts();
  renderOrder();
  renderKitchen();
  renderDelivery();
  renderCashStats();
  renderReports();
  renderPendingPayments();
  renderInventory();
  renderParking();
  renderRoleSpecificTools();
  renderWorkers();
  renderAnnouncements();
  renderExpenses();
  renderSupplierDocuments();
  renderAdminVisualStats();
  renderSchema();
  renderUsers();
  renderPrinterConfig();
  renderOperationalAdmin();
  renderTipAndAttendanceStats();
  renderPublicExperience();
  renderReservations();
}

function currentWorker() {
  if (!state.currentUser?.workerId) return null;
  return workers.find((worker) => Number(worker.id) === Number(state.currentUser.workerId)) || null;
}

function markWorkerShift() {
  if (!state.currentUser || state.currentUser.type !== "worker") {
    toast("Solo usuarios trabajadores marcan turno.");
    return;
  }
  const send = (position) => apiPost("worker_shift_start", {
    userId: state.currentUser.id,
    latitude: position?.coords?.latitude || 0,
    longitude: position?.coords?.longitude || 0
  }).then((data) => {
    const worker = currentWorker();
    if (worker) {
      worker.near = true;
      worker.workedDays = (worker.workedDays || 0) + (data.alreadyOpen ? 0 : 1);
      worker.lastShift = new Date().toISOString().slice(0, 10);
      attendance.unshift({ workerId: worker.id, name: worker.name, role: worker.role, date: new Date().toISOString().slice(0, 10), type: "in", at: new Date().toISOString().slice(0, 19).replace("T", " ") });
    }
    if ($("#workerClockStatus")) $("#workerClockStatus").textContent = data.distance === null ? "Turno iniciado. El local aun no tiene coordenadas configuradas." : `Turno iniciado. Distancia aproximada: ${data.distance} m.`;
    renderAll();
    alertPendingReservations(true);
    toast(data.alreadyOpen ? "Ya tenias turno registrado hoy." : "Turno diario iniciado.");
  }).catch((error) => {
    if ($("#workerClockStatus")) $("#workerClockStatus").textContent = error.message;
    toast(error.message);
  });

  if (!navigator.geolocation) {
    send(null);
    return;
  }
  navigator.geolocation.getCurrentPosition(send, () => send(null), { enableHighAccuracy: true, timeout: 8000 });
}

function markWorkerShiftEnd() {
  if (!state.currentUser || state.currentUser.type !== "worker") {
    toast("Solo usuarios trabajadores marcan salida.");
    return;
  }
  apiPost("worker_shift_end", { userId: state.currentUser.id }).then((data) => {
    const worker = currentWorker();
    if (worker && data.checkOut) {
      worker.out = data.checkOut.slice(11, 16);
      attendance.unshift({ workerId: worker.id, name: worker.name, role: worker.role, date: new Date().toISOString().slice(0, 10), type: "out", at: data.checkOut });
    }
    if ($("#workerClockStatus")) $("#workerClockStatus").textContent = "Salida registrada para el turno de hoy.";
    renderAll();
    toast("Salida registrada.");
  }).catch((error) => {
    if ($("#workerClockStatus")) $("#workerClockStatus").textContent = error.message;
    toast(error.message);
  });
}

let customerLookupTimer = null;
function lookupCustomer(phone) {
  window.clearTimeout(customerLookupTimer);
  const clean = phone.trim();
  if (clean.length < 6) return;
  customerLookupTimer = window.setTimeout(async () => {
    try {
      const data = await apiPost("customer_lookup", { phone: clean });
      if (data.customer) {
        if ($("#customerName")) $("#customerName").value = data.customer.name || "";
        if ($("#deliveryAddress")) $("#deliveryAddress").value = data.customer.address || "";
        toast("Cliente encontrado.");
      }
    } catch (error) {
      toast(error.message);
    }
  }, 400);
}

function canConfirmReservations() {
  return ["Administrador", "Administrador Local", "Cajero o Recepcionista", "Cajero"].includes(state.currentUser?.role);
}

let knownReservationIds = new Set(state.reservations.map((item) => Number(item.id)).filter(Boolean));
function alertPendingReservations(force = false) {
  if (!state.currentUser || !canConfirmReservations()) return;
  const pending = state.reservations.filter((item) => (item.status || "pendiente") === "pendiente");
  if (pending.length && force) toast(`Tienes ${pending.length} reservas pendientes por aceptar o cancelar.`);
}

function watchNewReservations() {
  if (!state.currentUser || !canConfirmReservations()) return;
  state.reservations.forEach((item) => {
    const id = Number(item.id);
    if (id && !knownReservationIds.has(id)) {
      knownReservationIds.add(id);
      if ((item.status || "pendiente") === "pendiente") toast(`Nueva reserva pendiente: ${item.name} ${item.date} ${item.time}.`);
    }
  });
}

async function pollReservations() {
  if (!state.currentUser || !canConfirmReservations()) return;
  try {
    const data = await apiPost("reservations", {});
    if (Array.isArray(data.reservations)) {
      state.reservations = data.reservations;
      watchNewReservations();
      renderReservations();
    }
  } catch {}
}

function defaultPageForModules(moduleList) {
  const pageByModule = {
    Reparto: "reparto",
    POS: "pos",
    Cocina: "cocina",
    Caja: "caja",
    Inventario: "inventario",
    Estacionamiento: "estacionamiento",
    Trabajadores: "trabajadores",
    Administracion: "admin",
    Reportes: "backoffice"
  };
  const priority = ["Reparto", "POS", "Cocina", "Caja", "Inventario", "Estacionamiento", "Trabajadores", "Administracion", "Reportes"];
  const moduleName = priority.find((name) => moduleList.includes(name));
  return pageByModule[moduleName] || "backoffice";
}

document.addEventListener("click", (event) => {
  const category = event.target.closest("[data-category]");
  if (category) {
    state.category = category.dataset.category;
    renderCategories();
    renderMenu();
  }
  const table = event.target.closest("[data-table]");
  if (table) {
    state.activeTable = Number(table.dataset.table);
    renderAll();
  }
  const product = event.target.closest("[data-product]");
  if (product) addProduct(product.dataset.product);
  const remove = event.target.closest("[data-remove]");
  if (remove) removeItem(Number(remove.dataset.remove));
  const ticket = event.target.closest("[data-ticket]");
  if (ticket) {
    const item = state.kitchen.find((entry) => entry.id === Number(ticket.dataset.ticket));
    item.status = ticket.dataset.status;
    apiPost("kitchen_status", { orderId: item.id, status: item.status }).catch((error) => toast(error.message));
    renderKitchen();
  }
  const chargeTicket = event.target.closest("[data-charge-ticket]");
  if (chargeTicket) {
    const item = state.kitchen.find((entry) => Number(entry.id) === Number(chargeTicket.dataset.chargeTicket));
    startCheckout(item);
  }
  const printTicket = event.target.closest("[data-print-ticket]");
  if (printTicket) {
    const item = state.kitchen.find((entry) => Number(entry.id) === Number(printTicket.dataset.printTicket));
    if (item) printComanda(printTicket.dataset.printTarget, item);
  }
  const restock = event.target.closest("[data-restock]");
  if (restock) {
    products.find((product) => product.id === restock.dataset.restock).stock += 10;
    apiPost("product", { mode: "restock", id: restock.dataset.restock, amount: 10 }).catch((error) => toast(error.message));
    renderAll();
  }
  const parkingExit = event.target.closest("[data-parking-exit]");
  if (parkingExit) {
    apiPost("parking_exit", { id: Number(parkingExit.dataset.parkingExit) })
      .then((data) => {
        const event = parkingEvents.find((item) => item.id === Number(parkingExit.dataset.parkingExit));
        if (event) {
          event.exitAt = data.exitAt;
          event.chargedAmount = data.chargedAmount;
        }
        renderParking();
        toast(`Salida registrada. Cobro: ${money(data.chargedAmount)}.`);
      })
      .catch((error) => toast(error.message));
  }
  const parkingSpot = event.target.closest("[data-parking-spot]");
  if (parkingSpot) {
    $("#parkingSpotSelect").value = parkingSpot.dataset.parkingSpot;
    if ($("#selectedParkingSpot")) $("#selectedParkingSpot").textContent = parkingSpot.dataset.parkingSpot;
    renderParking();
  }
  const deleteCategory = event.target.closest("[data-delete-category]");
  if (deleteCategory) {
    if (!confirm("Confirmar eliminacion de categoria.")) return;
    const id = Number(deleteCategory.dataset.deleteCategory);
    apiPost("category", { mode: "delete", id }).then(() => {
      categoryTree = categoryTree.filter((category) => category.id !== id);
      renderAll();
      toast("Categoria eliminada.");
    }).catch((error) => toast(error.message));
  }
  const updateCategory = event.target.closest("[data-update-category]");
  if (updateCategory) {
    if (!confirm("Confirmar actualizacion de categoria.")) return;
    const id = Number(updateCategory.dataset.updateCategory);
    const input = $(`[data-category-name="${id}"]`);
    const name = input?.value.trim();
    if (!name) return toast("Ingresa nombre de categoria.");
    apiPost("category", { mode: "update", id, name }).then(() => {
      const category = categoryTree.find((item) => Number(item.id) === id);
      if (category) category.name = name;
      products.forEach((product) => {
        if (product.category === input.defaultValue) product.category = name;
      });
      renderAll();
      toast("Categoria actualizada.");
    }).catch((error) => toast(error.message));
  }
  const routeStart = event.target.closest("[data-route-start]");
  if (routeStart) {
    const id = Number(routeStart.dataset.routeStart);
    apiPost("delivery_route", { orderId: id }).then((data) => {
      const ticket = state.kitchen.find((item) => Number(item.id) === id);
      if (ticket) {
        ticket.status = "en_ruta";
        ticket.routeStartedAt = data.routeStartedAt;
      }
      renderAll();
      toast("Ruta iniciada.");
    }).catch((error) => toast(error.message));
  }
  const deliveryConfirm = event.target.closest("[data-delivery-confirm]");
  if (deliveryConfirm) {
    const id = Number(deliveryConfirm.dataset.deliveryConfirm);
    apiPost("delivery_confirm", { orderId: id }).then(() => {
      const ticket = state.kitchen.find((item) => Number(item.id) === id);
      if (ticket) ticket.status = "entregado";
      renderAll();
      toast("Entrega confirmada.");
    }).catch((error) => toast(error.message));
  }
  const reservationConfirm = event.target.closest("[data-reservation-confirm]");
  if (reservationConfirm) {
    if (!confirm("Confirmar reserva.")) return;
    const id = Number(reservationConfirm.dataset.reservationConfirm);
    apiPost("reservation_confirm", { id }).then(() => {
      const reservation = state.reservations.find((item) => Number(item.id) === id);
      if (reservation) reservation.status = "confirmada";
      renderReservations();
      toast("Reserva confirmada.");
    }).catch((error) => toast(error.message));
  }
  const reservationCancel = event.target.closest("[data-reservation-cancel]");
  if (reservationCancel) {
    if (!confirm("Cancelar reserva.")) return;
    const id = Number(reservationCancel.dataset.reservationCancel);
    apiPost("reservation_cancel", { id }).then(() => {
      const reservation = state.reservations.find((item) => Number(item.id) === id);
      if (reservation) reservation.status = "cancelada";
      renderReservations();
      toast("Reserva cancelada.");
    }).catch((error) => toast(error.message));
  }
  const announcementDelete = event.target.closest("[data-announcement-delete]");
  if (announcementDelete) {
    if (!confirm("Eliminar novedad publica.")) return;
    const id = Number(announcementDelete.dataset.announcementDelete);
    apiPost("announcement_delete", { id }).then(() => {
      announcements = announcements.filter((item) => Number(item.id) !== id);
      renderAnnouncements();
      toast("Novedad eliminada.");
    }).catch((error) => toast(error.message));
  }
  const reviewApprove = event.target.closest("[data-review-approve]");
  if (reviewApprove) {
    const id = Number(reviewApprove.dataset.reviewApprove);
    const approved = Number(reviewApprove.dataset.approved);
    apiPost("review_moderate", { id, approved }).then(() => {
      const review = reviews.find((item) => Number(item.id) === id);
      if (review) review.approved = Boolean(approved);
      renderPublicExperience();
      toast("Comentario actualizado.");
    }).catch((error) => toast(error.message));
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "roleSelect") {
    state.role = event.target.value;
    renderRoles();
  }
  if (event.target.id === "sushiPromoSelect") {
    renderSushiBuilder();
  }
  if (event.target.matches("[data-available]")) {
    const product = products.find((item) => item.id === event.target.dataset.available);
    product.available = event.target.checked;
    apiPost("product", { id: product.id, available: product.available }).catch((error) => toast(error.message));
    renderAll();
  }
  if (["parkingEnabled", "parkingShape"].includes(event.target.id)) renderParking();
  if (event.target.id === "orderType") renderAll();
  if (event.target.id === "productCategory") renderProductSubcategories();
});

document.addEventListener("input", (event) => {
  if (event.target.id === "productSearch") renderProducts();
  if (event.target.id === "userSearch") renderUsers();
  if (event.target.id === "tipPercent") {
    $("#tipAmount").value = Math.round((Number($("#payTotal")?.value) || 0) * ((Number(event.target.value) || 0) / 100));
  }
  if (["payTotal", "payCash", "payDebit", "payTransfer", "currencySelect", "tipPercent", "tipAmount", "tipMethod"].includes(event.target.id)) updatePayments();
  if (["parkingRate", "parkingMinutes", "parkingPlace", "parkingSpots"].includes(event.target.id)) renderParking();
  if (event.target.id === "customerPhone") lookupCustomer(event.target.value);
});

$("#authModify")?.addEventListener("click", () => {
  state.modificationAuthorized = !state.modificationAuthorized;
  toast(state.modificationAuthorized ? "Cajero autorizo modificacion temporal." : "Autorizacion cerrada.");
});
$("#openLogin")?.addEventListener("click", () => $("#loginDialog").showModal());
$("#openLoginInline")?.addEventListener("click", () => $("#loginDialog").showModal());
$("#closeLogin")?.addEventListener("click", () => $("#loginDialog").close());
$("#logoutButton")?.addEventListener("click", () => {
  state.currentUser = null;
  state.role = "";
  localStorage.removeItem("restaurantUser");
  renderRoles();
  toast("Sesion cerrada.");
  window.location.href = "index.php";
});
$("#addSushiPromo")?.addEventListener("click", addSushiPromo);
$("#sendKitchen")?.addEventListener("click", sendToKitchen);
$("#printKitchenTicket")?.addEventListener("click", () => printComanda("cocina"));
$("#printWaiterTicket")?.addEventListener("click", () => printComanda("garzon"));
$("#printCashTicket")?.addEventListener("click", () => printComanda("caja"));
$("#chargeOrder")?.addEventListener("click", () => {
  const table = tables.find((item) => item.id === state.activeTable);
  const order = activeOrder();
  const tableCode = table?.code || `Mesa ${state.activeTable}`;
  const existingTicket = state.currentOrderType === "consumo"
    ? state.kitchen.find((item) => item.type === "consumo" && (item.table === tableCode || Number(item.table) === Number(state.activeTable)) && !["pagado", "entregado"].includes(item.status))
    : null;
  startCheckout(existingTicket || {
    id: null,
    table: tableCode,
    type: state.currentOrderType,
    items: order,
    total: orderTotal(order),
    paymentMethod: $("#orderPaymentMethod")?.value || ""
  });
});
$("#closeSale")?.addEventListener("click", closeSale);
$("#closeCashShift")?.addEventListener("click", async () => {
  const period = $("#cashClosePeriod")?.value || "diario";
  if (!confirm(`Confirmar cierre de caja ${period}.`)) return;
  try {
    const data = await apiPost("cash_close", { userId: state.currentUser?.id || null, period });
    cashClosures.unshift(data.closure);
    renderCashStats();
    toast(`Caja ${period} cerrada.`);
  } catch (error) {
    toast(error.message);
  }
});
$("#startWorkerShift")?.addEventListener("click", markWorkerShift);
$("#endWorkerShift")?.addEventListener("click", markWorkerShiftEnd);
$("#exportPayroll")?.addEventListener("click", exportPayroll);
$("#exportWorkerPayroll")?.addEventListener("click", exportSelectedWorkerPayroll);
$("#generateParking")?.addEventListener("click", () => {
  renderParking();
  apiPost("parking", {
    enabled: $("#parkingEnabled").checked,
    hourlyRate: Number($("#parkingRate").value) || 0,
    shape: $("#parkingShape").value,
    location: $("#parkingPlace").value,
    spots: Number($("#parkingSpots")?.value) || 20
  }).catch((error) => toast(error.message));
  toast(`Prototipo generado: ${$("#parkingPlace").value}.`);
});

$("#parkingPlate")?.addEventListener("blur", async (event) => {
  const plate = event.target.value.trim();
  if (!plate) return;
  try {
    const data = await apiPost("parking_plate", { plate });
    if (data.vehicle) {
      $("#vehicleModel").value = data.vehicle.model || "";
      $("#vehicleColor").value = data.vehicle.color || "";
      $("#vehicleType").value = data.vehicle.type || "";
      toast("Patente encontrada en historial.");
    }
  } catch (error) {
    toast(error.message);
  }
});

$("#parkingEntryForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  if (!payload.spotCode) return toast("Selecciona un calzo libre desde el plano.");
  try {
    const data = await apiPost("parking_entry", payload);
    parkingEvents.unshift(data.event);
    form.reset();
    renderParking();
    toast(`Vehiculo ${data.event.plate} ingresado en ${data.event.spotCode}.`);
  } catch (error) {
    toast(error.message);
  }
});

$("#reservationForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!confirm("Confirmar solicitud de reserva.")) return;
  const data = Object.fromEntries(new FormData(event.currentTarget));
  apiPost("reservation", data).then((response) => {
    state.reservations.unshift({ ...data, id: response.id, status: "pendiente" });
    watchNewReservations();
    event.currentTarget.reset();
    renderReservations();
    toast("Reserva guardada. Queda pendiente de confirmacion.");
  }).catch((error) => toast(error.message));
});

$("#reviewForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Enviar calificacion al sitio.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  try {
    const data = await apiPost("review", payload);
    reviews.unshift({ id: data.id, name: payload.name, rating: Number(payload.rating), ambiente: Number(payload.ambiente), comida: Number(payload.comida), demora: Number(payload.demora), atencion: Number(payload.atencion), comment: payload.comment, approved: true, createdAt: new Date().toISOString() });
    form.reset();
    renderPublicExperience();
    toast("Gracias por calificar.");
  } catch (error) {
    toast(error.message);
  }
});

$("#contentForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!confirm("Confirmar publicacion de cambios del sitio.")) return;
  const formData = new FormData(event.currentTarget);
  state.content = { ...state.content, ...Object.fromEntries(formData) };
  state.content.show_sushi_builder = formData.has("show_sushi_builder");
  apiSubmit("content", formData).then((data) => {
    if (data.logoUrl) state.content.logo_url = data.logoUrl;
    renderContent();
    toast("Contenido publico actualizado.");
  }).catch((error) => toast(error.message));
});

$("#announcementForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar publicacion de novedad.")) return;
  const form = event.currentTarget;
  const payload = new FormData(form);
  try {
    const data = await apiSubmit("announcement", payload);
    announcements.unshift(data.announcement);
    form.reset();
    renderAnnouncements();
    toast("Novedad publicada en el sitio.");
  } catch (error) {
    toast(error.message);
  }
});

$("#expenseForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar registro de gasto.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  try {
    const data = await apiPost("expense", payload);
    expenses.unshift({ id: data.id, category: payload.category, description: payload.description, amount: Number(payload.amount), date: payload.date });
    form.reset();
    renderExpenses();
    toast("Gasto registrado.");
  } catch (error) {
    toast(error.message);
  }
});

$("#categoryForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar creacion de categoria.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  try {
    const data = await apiPost("category", { mode: "create", ...payload });
    categoryTree.push({ id: data.id, name: payload.name, subcategories: [] });
    form.reset();
    renderAll();
    toast("Categoria creada.");
  } catch (error) {
    toast(error.message);
  }
});

$("#addonForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar adicional.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  try {
    const data = await apiPost("addon", payload);
    productAddons.push({ id: data.id || Date.now(), name: payload.name, price: Number(payload.price) || 0, active: true });
    form.reset();
    renderAll();
    toast("Adicional guardado.");
  } catch (error) {
    toast(error.message);
  }
});

$("#subcategoryForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar creacion de subcategoria.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  try {
    const data = await apiPost("subcategory", { mode: "create", ...payload });
    const category = categoryTree.find((item) => Number(item.id) === Number(payload.categoryId));
    if (category) category.subcategories.push({ id: data.id, name: payload.name });
    form.reset();
    renderAll();
    toast("Subcategoria creada.");
  } catch (error) {
    toast(error.message);
  }
});

$("#productForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar producto.")) return;
  const form = event.currentTarget;
  const payload = new FormData(form);
  payload.set("mode", "create");
  try {
    const data = await apiSubmit("product", payload);
    products.push(data.product);
    form.reset();
    renderAll();
    toast("Producto agregado al inventario.");
  } catch (error) {
    toast(error.message);
  }
});

$("#supplierForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar documento de proveedor.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  try {
    const data = await apiPost("supplier_document", payload);
    supplierDocuments.unshift({
      id: data.id,
      supplier: payload.supplier,
      documentType: payload.documentType,
      documentNumber: payload.documentNumber,
      amount: Number(payload.amount),
      date: payload.date,
      notes: payload.notes
    });
    form.reset();
    renderSupplierDocuments();
    toast("Compra de proveedor guardada.");
  } catch (error) {
    toast(error.message);
  }
});

$("#manualShiftForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar ingreso manual de turno.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  try {
    await apiPost("manual_shift", payload);
    const worker = workers.find((item) => Number(item.id) === Number(payload.workerId));
    if (worker) {
      worker.workedDays = (worker.workedDays || 0) + 1;
      worker.manualDays = (worker.manualDays || 0) + 1;
      worker.lastShift = payload.date;
      worker.in = payload.checkIn;
      worker.out = payload.checkOut;
      worker.near = true;
    }
    form.reset();
    renderWorkers();
    toast("Dia trabajado ingresado manualmente.");
  } catch (error) {
    toast(error.message);
  }
});

$("#loginForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const credentials = Object.fromEntries(new FormData(event.currentTarget));
  const doLogin = (position) => apiPost("login", {
    ...credentials,
    latitude: position?.coords?.latitude || 0,
    longitude: position?.coords?.longitude || 0
  });
  try {
    const data = await new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        doLogin(null).then(resolve).catch(reject);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => doLogin(position).then(resolve).catch(reject),
        () => doLogin(null).then(resolve).catch(reject),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });
    state.currentUser = data.user;
    localStorage.setItem("restaurantUser", JSON.stringify(data.user));
    roles[data.user.role] = data.user.modules;
    $("#loginDialog").close();
    renderAll();
    alertPendingReservations(true);
    toast(`Bienvenido, ${data.user.name}.`);
    if (data.user.type === "worker") {
      markWorkerShift();
    }
    const currentPage = new URLSearchParams(window.location.search).get("page");
    const targetPage = defaultPageForModules(data.user.modules || roles[data.user.role] || []);
    window.location.href = currentPage ? window.location.href : `index.php?page=${targetPage}`;
  } catch (error) {
    toast(error.message);
  }
});

$("#userForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Confirmar creacion de usuario.")) return;
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form));
  payload.creatorRole = state.currentUser?.role || "";
  try {
    const data = await apiPost("create_user", payload);
    users.push(data.user);
    if (data.user.type === "worker") {
      workers.push({
        id: data.user.workerId,
        name: data.user.name,
        role: data.user.workerRole,
        in: "09:00",
        out: "17:00",
        rate: Number(payload.hourlyRate) || 0,
        dailyRate: Number(payload.dailyRate) || 0,
        overtimeRate: Number(payload.overtimeRate) || 0,
        contractType: payload.contractType,
        payFrequency: payload.payFrequency,
        monthlySalary: Number(payload.monthlySalary) || 0,
        active: true,
        near: false,
        workedDays: 0,
        manualDays: 0
      });
    }
    form.reset();
    renderUsers();
    toast("Usuario creado por administrador.");
  } catch (error) {
    toast(error.message);
  }
});

document.addEventListener("submit", async (event) => {
  const announcementForm = event.target.closest("[data-announcement-edit]");
  if (announcementForm) {
    event.preventDefault();
    if (!confirm("Confirmar actualizacion de novedad.")) return;
    const payload = Object.fromEntries(new FormData(announcementForm));
    payload.id = Number(announcementForm.dataset.announcementEdit);
    payload.active = announcementForm.querySelector('[name="active"]').checked ? 1 : 0;
    try {
      await apiPost("announcement_update", payload);
      const item = announcements.find((entry) => Number(entry.id) === Number(payload.id));
      if (item) {
        item.title = payload.title;
        item.body = payload.body;
        item.active = Boolean(payload.active);
      }
      renderAnnouncements();
      toast("Novedad actualizada.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  const hourForm = event.target.closest("[data-business-hour]");
  if (hourForm) {
    event.preventDefault();
    if (!confirm("Confirmar horario del local.")) return;
    const payload = Object.fromEntries(new FormData(hourForm));
    const weekday = Number(hourForm.dataset.businessHour);
    const row = { weekday, enabled: hourForm.querySelector('[name="enabled"]').checked, open: payload.open, close: payload.close };
    try {
      await apiPost("business_hours", { hours: [row] });
      const existing = businessHours.find((item) => Number(item.weekday) === weekday);
      if (existing) Object.assign(existing, row);
      renderPublicExperience();
      toast("Horario actualizado.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  const workerForm = event.target.closest("[data-worker-edit]");
  if (!workerForm) return;
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(workerForm));
  payload.id = Number(workerForm.dataset.workerEdit);
  payload.active = workerForm.querySelector('[name="active"]').checked ? 1 : 0;
  const schedules = weekdayLabels.map((_, weekday) => ({
    weekday,
    enabled: workerForm.querySelector(`[name="scheduleEnabled${weekday}"]`)?.checked ? 1 : 0,
    start: payload[`scheduleStart${weekday}`] || "09:00",
    end: payload[`scheduleEnd${weekday}`] || "18:00"
  }));
  try {
    const data = await apiPost("worker_update", payload);
    await apiPost("worker_schedule", { workerId: payload.id, schedules });
    const worker = workers.find((item) => Number(item.id) === Number(payload.id));
    if (worker) {
      const previous = { ...worker };
      worker.name = payload.name;
      worker.role = payload.role;
      worker.rate = Number(payload.hourlyRate) || 0;
      worker.dailyRate = Number(payload.dailyRate) || 0;
      worker.overtimeRate = Number(payload.overtimeRate) || 0;
      worker.contractType = payload.contractType;
      worker.payFrequency = payload.payFrequency;
      worker.monthlySalary = Number(payload.monthlySalary) || 0;
      worker.active = Boolean(payload.active);
      worker.schedules = schedules.map((item) => ({ ...item, enabled: Boolean(item.enabled) }));
      if (data.historyLogged) {
        worker.history ||= [];
        worker.history.unshift({
          oldContractType: previous.contractType,
          newContractType: worker.contractType,
          oldDailyRate: previous.dailyRate || 0,
          newDailyRate: worker.dailyRate || 0,
          oldMonthlySalary: previous.monthlySalary || 0,
          newMonthlySalary: worker.monthlySalary || 0,
          changedAt: new Date().toISOString().slice(0, 19).replace("T", " "),
          note: payload.note || "Cambio registrado por administrador"
        });
      }
      users.forEach((user) => {
        if (Number(user.workerId) === Number(worker.id)) {
          user.name = worker.name;
          user.role = worker.role;
          user.workerRole = worker.role;
          user.active = worker.active;
        }
      });
    }
    renderAll();
    toast(data.historyLogged ? "Trabajador actualizado con historial de contrato." : "Trabajador actualizado.");
  } catch (error) {
    toast(error.message);
  }
});

document.addEventListener("submit", async (event) => {
  const printerForm = event.target.closest("[data-printer-target]");
  if (!printerForm) return;
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(printerForm));
  payload.target = printerForm.dataset.printerTarget;
  payload.enabled = printerForm.querySelector('[name="enabled"]').checked ? 1 : 0;
  try {
    await apiPost("printer_config", payload);
    const printer = printers.find((item) => item.target === payload.target);
    if (printer) {
      printer.name = payload.name;
      printer.connectionType = payload.connectionType;
      printer.address = payload.address;
      printer.enabled = Boolean(payload.enabled);
    }
    renderPrinterConfig();
    toast("Impresora de comanda actualizada.");
  } catch (error) {
    toast(error.message);
  }
});

document.addEventListener("submit", async (event) => {
  const optionForm = event.target.closest("[data-sushi-option-price]");
  if (!optionForm) return;
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(optionForm));
  payload.id = Number(optionForm.dataset.sushiOptionPrice);
  try {
    await apiPost("sushi_option_price", payload);
    Object.values(window.APP_BOOTSTRAP.sushiOptions || {}).flat().forEach((option) => {
      if (Number(option.id) === Number(payload.id)) option.extraPrice = Number(payload.price) || 0;
    });
    renderAll();
    toast("Valor adicional de corte actualizado.");
  } catch (error) {
    toast(error.message);
  }
});

document.addEventListener("submit", async (event) => {
  const tipForm = event.target.closest("[data-tip-rule]");
  if (!tipForm) return;
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(tipForm));
  payload.role = tipForm.dataset.tipRule;
  try {
    await apiPost("tip_rule", payload);
    const rule = tipRules.find((item) => item.role === payload.role);
    if (rule) {
      rule.percentage = Number(payload.percentage) || 0;
      rule.payFrequency = payload.payFrequency;
    }
    renderAll();
    toast("Regla de propina actualizada.");
  } catch (error) {
    toast(error.message);
  }
});

document.addEventListener("submit", async (event) => {
  const productForm = event.target.closest("[data-product-edit]");
  if (!productForm) return;
  event.preventDefault();
  const payload = new FormData(productForm);
  payload.set("mode", "update");
  payload.set("id", productForm.dataset.productEdit);
  if (!productForm.querySelector('[name="available"]').checked) payload.delete("available");
  try {
    const data = await apiSubmit("product", payload);
    const product = products.find((item) => item.id === productForm.dataset.productEdit);
    if (product) {
      product.name = payload.get("name");
      product.category = payload.get("category");
      product.price = Number(payload.get("price")) || 0;
      product.stock = Number(payload.get("stock")) || 0;
      product.available = productForm.querySelector('[name="available"]').checked;
      if (data.imagePath) product.imagePath = data.imagePath;
    }
    renderAll();
    toast("Producto actualizado.");
  } catch (error) {
    toast(error.message);
  }
});

function renderWorkers() {
  if (!$("#workersGrid")) return;
  $("#workersGrid").innerHTML = workers.map((worker) => {
    const [inHour, inMinute] = (worker.in || "09:00").split(":").map(Number);
    const [outHour, outMinute] = (worker.out || "17:00").split(":").map(Number);
    const hours = Math.max(0, ((outHour * 60 + outMinute) - (inHour * 60 + inMinute)) / 60);
    const noContractRates = worker.contractType === "sin_contrato"
      ? `<p>Valor dia ${money(worker.dailyRate || 0)} · hora extra ${money(worker.overtimeRate || 0)}</p>`
      : "";
    const estimatedPay = worker.contractType === "con_contrato" && worker.monthlySalary
      ? worker.monthlySalary
      : (worker.workedDays || 0) * (worker.dailyRate || hours * worker.rate);
    return `<article class="worker-card">
      <header><h3>${worker.name}</h3><span>${worker.role}</span></header>
      <p>Turno ${worker.in || "09:00"} a ${worker.out || "17:00"} · ${hours.toFixed(1)} horas</p>
      <p><strong>Asignado hoy:</strong> ${scheduledTodayText(worker)}</p>
      <p>${worker.near ? "Ubicacion cercana validada" : "Fuera del radio del local"}</p>
      <p>${worker.contractType === "con_contrato" ? "Con contrato" : "Sin contrato"} · pago ${worker.payFrequency || "semanal"}</p>
      ${noContractRates}
      <strong>Salario aprox. ${money(estimatedPay)}</strong>
    </article>`;
  }).join("");
  renderManualShiftOptions();
  renderPayroll();
}

function payrollFor(worker) {
  const workedDays = worker.workedDays || 0;
  const overtimeHours = worker.overtimeHours || 0;
  const baseGross = worker.contractType === "con_contrato" && worker.monthlySalary
    ? Number(worker.monthlySalary)
    : (workedDays * Number(worker.dailyRate || 0)) + (overtimeHours * Number(worker.overtimeRate || 0));
  const rule = tipRules.find((item) => item.role === worker.role);
  const totalTips = tips.reduce((sum, tip) => sum + Number(tip.amount || 0), 0);
  const eligibleWorkers = workers.filter((item) => item.role === worker.role && item.payFrequency === rule?.payFrequency);
  const tipShare = rule && worker.payFrequency === rule.payFrequency && eligibleWorkers.length
    ? Math.round((totalTips * (Number(rule.percentage || 0) / 100)) / eligibleWorkers.length)
    : 0;
  const gross = baseGross + tipShare;
  const pension = worker.contractType === "con_contrato" ? Math.round(gross * 0.10) : 0;
  const health = worker.contractType === "con_contrato" ? Math.round(gross * 0.07) : 0;
  const unemployment = worker.contractType === "con_contrato" ? Math.round(gross * 0.006) : 0;
  return { gross, baseGross, tipShare, pension, health, unemployment, overtimeHours, net: gross - pension - health - unemployment };
}

function renderPayroll() {
  if (!$("#payrollList")) return;
  const totals = workers.reduce((acc, worker) => {
    const pay = payrollFor(worker);
    acc.gross += pay.gross;
    acc.net += pay.net;
    return acc;
  }, { gross: 0, net: 0 });
  if ($("#payrollStats")) {
    $("#payrollStats").innerHTML = `
      <div class="stat">Trabajadores<strong>${workers.length}</strong></div>
      <div class="stat">Bruto estimado<strong>${money(totals.gross)}</strong></div>
      <div class="stat">Liquido estimado<strong>${money(totals.net)}</strong></div>
      <div class="stat">Propinas liquidadas<strong>${money(workers.reduce((sum, worker) => sum + payrollFor(worker).tipShare, 0))}</strong></div>`;
  }
  $("#payrollList").innerHTML = workers.map((worker) => {
    const pay = payrollFor(worker);
    const contractLabel = worker.contractType === "con_contrato" ? "Contrato" : `Sin contrato · dia ${money(worker.dailyRate || 0)}`;
    return `<div class="payroll-row">
      <span><strong>${worker.name}</strong><br><small>${worker.role} · ${contractLabel} · propina ${money(pay.tipShare)} · ${worker.workedDays || 0} dias</small></span>
      <span><small>Desc. ${money(pay.pension + pay.health + pay.unemployment)}</small><br><strong>${money(pay.net)}</strong></span>
    </div>`;
  }).join("");
}

function renderReservations() {
  if (!$("#reservationList")) return;
  if (!canConfirmReservations()) {
    $("#reservationList").innerHTML = "";
    return;
  }
  $("#reservationList").innerHTML = state.reservations.length ? state.reservations.map((item) => {
    const status = item.status || "pendiente";
    const action = canConfirmReservations() && status !== "confirmada" && item.id
      ? `<button class="state-button" data-reservation-confirm="${item.id}" type="button">Confirmar</button>
         <button class="state-button" data-reservation-cancel="${item.id}" type="button">Cancelar</button>`
      : "";
    return `<li>
      <strong>${item.name}</strong> · ${item.people} personas · ${item.date} ${item.time}<br>
      <small>Celular ${item.phone || "sin celular"} · ${status}</small>
      ${action}
    </li>`;
  }).join("") : "<li>No hay reservas registradas.</li>";
}

function exportPayroll() {
  const rows = [
    ["Empresa", state.content.name || ""],
    ["RUN", state.content.company_run || ""],
    ["Giro", state.content.company_business_type || ""],
    ["Logo", state.content.logo_url || ""],
    [],
    ["Trabajador", "Cargo", "Contrato", "Dias", "Valor dia", "Valor hora extra", "Propina asignada", "Sueldo base/bruto", "AFP 10%", "Salud 7%", "Seguro cesantia", "Liquido"]
  ];
  workers.forEach((worker) => {
    const pay = payrollFor(worker);
    rows.push([
      worker.name,
      worker.role,
      worker.contractType === "con_contrato" ? "Con contrato" : "Sin contrato",
      worker.workedDays || 0,
      worker.dailyRate || 0,
      worker.overtimeRate || 0,
      pay.tipShare,
      pay.gross,
      pay.pension,
      pay.health,
      pay.unemployment,
      pay.net
    ]);
  });
  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(";")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `planilla-pago-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  toast("Planilla exportada con datos de empresa y logo.");
}

function exportSelectedWorkerPayroll() {
  const id = Number($("#payrollWorkerSelect")?.value);
  const worker = workers.find((item) => Number(item.id) === id);
  if (!worker) return toast("Selecciona un trabajador.");
  const pay = payrollFor(worker);
  const rows = [
    ["Liquidacion de sueldo"],
    ["Empresa", state.content.name || ""],
    ["RUN", state.content.company_run || ""],
    ["Giro", state.content.company_business_type || ""],
    ["Logo", state.content.logo_url || ""],
    ["Fecha", new Date().toISOString().slice(0, 10)],
    [],
    ["Trabajador", worker.name],
    ["Cargo", worker.role],
    ["Contrato", worker.contractType === "con_contrato" ? "Con contrato" : "Sin contrato"],
    ["Dias trabajados", worker.workedDays || 0],
    ["Valor dia", worker.dailyRate || 0],
    ["Valor hora extra", worker.overtimeRate || 0],
    ["Sueldo bruto", pay.gross],
    ["Propina asignada", pay.tipShare],
    ["AFP 10%", pay.pension],
    ["Salud 7%", pay.health],
    ["Seguro cesantia", pay.unemployment],
    ["Liquido a pagar", pay.net]
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(";")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `liquidacion-${worker.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  toast("Liquidacion generada.");
}

function renderSushiBuilder() {
  if (!$("#sushiBuilder")) return;
  const selectablePromos = sushiPromotions.filter((promo) => promo.choiceEnabled);
  const promoSelect = $("#sushiPromoSelect");
  if (promoSelect) {
    promoSelect.innerHTML = selectablePromos.map((promo) =>
      `<option value="${promo.id}" ${String(promo.id) === String(promoSelect.value) ? "selected" : ""}>${promo.name} · ${promo.rolls} roll${promo.rolls > 1 ? "s" : ""} · ${money(promo.price)}</option>`
    ).join("");
  }
  const selectedPromo = selectablePromos.find((promo) => String(promo.id) === promoSelect?.value) || selectablePromos[0] || { rolls: 5 };
  const fallback = {
    envoltura: [{ name: "Panko", extraPrice: 0 }, { name: "Palta", extraPrice: 900 }, { name: "Salmon", extraPrice: 1200 }, { name: "Tempura", extraPrice: 0 }],
    proteina: [{ name: "Salmon", extraPrice: 1200 }, { name: "Pollo", extraPrice: 0 }, { name: "Camaron", extraPrice: 800 }],
    queso: [{ name: "Con queso", extraPrice: 0 }, { name: "Sin queso", extraPrice: 0 }],
    nori: [{ name: "Con nori", extraPrice: 0 }, { name: "Sin nori", extraPrice: 0 }],
    verdura: [{ name: "Cebollin", extraPrice: 0 }, { name: "Pepino", extraPrice: 0 }]
  };
  const fields = window.APP_BOOTSTRAP?.sushiOptions || fallback;
  $("#sushiBuilder").innerHTML = Array.from({ length: selectedPromo.rolls }, (_, rollIndex) => `
    <fieldset class="roll-builder">
      <legend>Roll ${rollIndex + 1} · 10 cortes</legend>
      <div class="builder-grid">
        ${Object.entries(fields).map(([name, options]) => `
          <label>${name}
            <select data-sushi-roll="${rollIndex + 1}" data-sushi="${name}">
              ${options.map((option) => {
                const normalized = typeof option === "string" ? { name: option, extraPrice: 0 } : option;
                return `<option value="${normalized.name}" data-extra="${normalized.extraPrice || 0}">${normalized.name}${normalized.extraPrice ? ` +${money(normalized.extraPrice)}` : ""}</option>`;
              }).join("")}
            </select>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");
}

function addSushiPromo() {
  const selectedPromo = sushiPromotions.find((promo) => String(promo.id) === $("#sushiPromoSelect").value) || sushiPromotions.find((promo) => promo.choiceEnabled);
  if (!selectedPromo) return toast("No hay promociones a eleccion configuradas.");
  const rolls = Array.from({ length: selectedPromo.rolls }, (_, rollIndex) => {
    const rollNumber = rollIndex + 1;
    const parts = $$(`[data-sushi-roll="${rollNumber}"]`).map((select) => {
      const extra = Number(select.selectedOptions?.[0]?.dataset.extra || 0);
      return `${select.dataset.sushi}: ${select.value}${extra ? ` (+${money(extra)})` : ""}`;
    });
    return `Roll ${rollNumber}: ${parts.join(", ")}`;
  });
  const extraTotal = $$("[data-sushi-roll]").reduce((sum, select) => sum + Number(select.selectedOptions?.[0]?.dataset.extra || 0), 0);
  activeOrder().push({
    id: "promo50",
    name: selectedPromo.name,
    price: selectedPromo.price + extraTotal,
    qty: 1,
    note: `${selectedPromo.rolls} roll${selectedPromo.rolls > 1 ? "s" : ""} de 10 cortes · ${extraTotal ? `Adicionales ${money(extraTotal)} · ` : ""}${rolls.join(" | ")}`
  });
  renderAll();
}

applyBootstrapControls();
loadCheckoutOrder();
renderSushiBuilder();
renderAll();
window.setInterval(pollReservations, 30000);
