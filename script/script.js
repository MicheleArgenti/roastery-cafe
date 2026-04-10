// --- MENU DATA (unchanged) ---
const menuItems = [
  { id: 1, nameEn: "Slow Pour Latte", nameIt: "Latte Lento", price: 5.25, emoji: "🥛" },
  { id: 2, nameEn: "Honey Cinnamon Cortado", nameIt: "Cortado Miele e Cannella", price: 5.75, emoji: "🍯" },
  { id: 3, nameEn: "Single Origin Espresso", nameIt: "Espresso Monorigine", price: 3.75, emoji: "☕" },
  { id: 4, nameEn: "Matcha Forest", nameIt: "Foresta Matcha", price: 5.50, emoji: "🍵" },
  { id: 5, nameEn: "Butter Croissant", nameIt: "Cornetto al Burro", price: 4.20, emoji: "🥐" },
  { id: 6, nameEn: "Artisan Avocado Toast", nameIt: "Toast all'Avocado Artigianale", price: 7.90, emoji: "🥑" }
];

const eventsData = [
  { date: "VEN, 18 APR · 19:30", titleEn: "Jazz & Wine Night", titleIt: "Notte Jazz & Vino", descEn: "Smooth trio with local legend Marcus Greene. Free entry.", descIt: "Trio jazz con la leggenda locale Marcus Greene. Ingresso libero." },
  { date: "SAB, 26 APR · 20:00", titleEn: "Acoustic Folk Session", titleIt: "Sessioni Folk Acustiche", descEn: "Emma Rose & band — indie folk under dim lights.", descIt: "Emma Rose & band — folk indie sotto luci soffuse." },
  { date: "VEN, 2 MAG · 19:00", titleEn: "Open Mic Roast", titleIt: "Open Mic del Caffè", descEn: "Sign up at 6:30. Showcase your talent, win coffee.", descIt: "Iscriviti alle 18:30. Metti in mostra il tuo talento, vinci caffè." },
  { date: "SAB, 10 MAG · 20:30", titleEn: "Latin Beats Night", titleIt: "Notte Ritmi Latino", descEn: "Salsa & bossa nova — dance or just listen.", descIt: "Salsa e bossa nova — balla o ascolta." }
];

let cart = [];
let loyaltyPoints = 0;
let activeDiscount = 0;
const POINTS_PER_DOLLAR = 10;
let currentLang = 'en'; // 'en' or 'it'

// Translation dictionary for UI elements
const translations = {
  en: {
    logoText: "The Roastery Café", logoTagline: "Artisanal coffee · soulful music",
    navOrder: "Order", navLoyalty: "Loyalty", navEvents: "Events", navOnlineOrder: "Online Order",
    heroTitle: "Brewed with passion, served with rhythm.",
    heroDesc: "Small-batch roasts, live jazz nights & a loyalty program that rewards every sip. Order online or join us in the heart of the city.",
    heroOrderBtn: "Order Now", heroEventsBtn: "See Events →",
    orderTitle: "✦ online ordering ✦", orderSub: "Freshly roasted. Handcrafted. Delivered to your table or ready for pickup.",
    cartTitle: "Your Order", checkoutText: "Complete Order (Earn Points)", cartNote: "✨ Every $1 spent = 10 loyalty points. Redeem for free drinks!",
    loyaltyTitle: "☕ The Roastery Rewards", loyaltyDesc: "Earn points on every purchase, unlock free drinks & exclusive event access.",
    pointsLabel: "points", redeemText: "Redeem 200 points (free drink)", vipNote: "Members get 10% off after 500 pts",
    eventsTitle: "🎶 live music nights", eventsSub: "Every week, our stage comes alive with local artists, jazz, acoustic & more.",
    footerText: "© 2025 The Roastery Café — 47 Brewery Lane, Downtown — (555) 328-9762", footerTag: "Artisanal coffee · loyalty rewards · intimate live music",
    emptyCart: "Your cart is empty", totalPrefix: "Total:", subtotalPrefix: "Subtotal:", discountPrefix: "Discount:",
    addToast: "added to cart", removeToast: "Item removed", orderPlaced: "Order confirmed! Points added. Thank you.",
    redeemSuccess: "200 points redeemed! $6 discount applied.", redeemFail: "Not enough points.", redeemFreeAdded: "Added a FREE drink to your cart!",
    pointsEarnedToast: "You earned {points} loyalty points!", discountExists: "Discount already applied to this order."
  },
  it: {
    logoText: "The Roastery Café", logoTagline: "Caffè artigianale · musica dal vivo",
    navOrder: "Ordina", navLoyalty: "Fedeltà", navEvents: "Eventi", navOnlineOrder: "Ordina Online",
    heroTitle: "Preparato con passione, servito con ritmo.",
    heroDesc: "Tostature artigianali, serate jazz e un programma fedeltà che premia ogni sorso. Ordina online o vieni nel cuore della città.",
    heroOrderBtn: "Ordina Ora", heroEventsBtn: "Vedi Eventi →",
    orderTitle: "✦ ordinazione online ✦", orderSub: "Fresco tostato. Artigianale. Consegnato al tavolo o pronto per il ritiro.",
    cartTitle: "Il tuo ordine", checkoutText: "Completa ordine (guadagna punti)", cartNote: "✨ Ogni $1 speso = 10 punti fedeltà. Riscatta per bevande gratis!",
    loyaltyTitle: "☕ Premi The Roastery", loyaltyDesc: "Guadagna punti su ogni acquisto, sblocca bevande gratis e accesso esclusivo agli eventi.",
    pointsLabel: "punti", redeemText: "Riscatta 200 punti (bevanda gratis)", vipNote: "I membri ottengono 10% di sconto dopo 500 punti",
    eventsTitle: "🎶 serate di musica live", eventsSub: "Ogni settimana il nostro palco si anima con artisti locali, jazz, acustico e altro.",
    footerText: "© 2025 The Roastery Café — 47 Brewery Lane, Centro — (555) 328-9762", footerTag: "Caffè artigianale · premi fedeltà · musica intima dal vivo",
    emptyCart: "Il carrello è vuoto", totalPrefix: "Totale:", subtotalPrefix: "Subtotale:", discountPrefix: "Sconto:",
    addToast: "aggiunto al carrello", removeToast: "Articolo rimosso", orderPlaced: "Ordine confermato! Punti aggiunti. Grazie.",
    redeemSuccess: "200 punti riscattati! Sconto di $6 applicato.", redeemFail: "Punti insufficienti.", redeemFreeAdded: "Bevanda GRATUITA aggiunta al carrello!",
    pointsEarnedToast: "Hai guadagnato {points} punti fedeltà!", discountExists: "Sconto già applicato a questo ordine."
  }
};

function updateUIByLang() {
  const t = translations[currentLang];
  document.getElementById("logoText").innerText = t.logoText;
  document.getElementById("logoTagline").innerText = t.logoTagline;
  document.getElementById("navOrder").innerHTML = `<i class="fas fa-mug-hot"></i> ${t.navOrder}`;
  document.getElementById("navLoyalty").innerHTML = `<i class="fas fa-gem"></i> ${t.navLoyalty}`;
  document.getElementById("navEvents").innerHTML = `<i class="fas fa-calendar-alt"></i> ${t.navEvents}`;
  document.getElementById("navOnlineOrder").innerHTML = `<i class="fas fa-shopping-cart"></i> ${t.navOnlineOrder}`;
  document.getElementById("heroTitle").innerText = t.heroTitle;
  document.getElementById("heroDesc").innerText = t.heroDesc;
  document.getElementById("heroOrderBtn").querySelector("span").innerText = t.heroOrderBtn;
  document.getElementById("heroEventsBtn").querySelector("span").innerText = t.heroEventsBtn;
  document.getElementById("orderTitle").innerText = t.orderTitle;
  document.getElementById("orderSub").innerText = t.orderSub;
  document.getElementById("cartTitle").innerHTML = `<i class="fas fa-shopping-bag"></i> ${t.cartTitle}`;
  document.getElementById("checkoutText").innerText = t.checkoutText;
  document.getElementById("cartNote").innerText = t.cartNote;
  document.getElementById("loyaltyTitle").innerHTML = t.loyaltyTitle;
  document.getElementById("loyaltyDesc").innerText = t.loyaltyDesc;
  document.getElementById("pointsLabel").innerText = t.pointsLabel;
  document.getElementById("redeemText").innerText = t.redeemText;
  document.getElementById("vipNote").innerText = t.vipNote;
  document.getElementById("eventsTitle").innerHTML = t.eventsTitle;
  document.getElementById("eventsSub").innerText = t.eventsSub;
  document.getElementById("footerText").innerHTML = t.footerText;
  document.getElementById("footerTag").innerText = t.footerTag;
  document.getElementById("langBtnText").innerText = currentLang === 'en' ? 'IT' : 'EN';
  renderMenu();
  renderEvents();
  renderCart();
  updateLoyaltyUI();
}

function renderMenu() {
  const container = document.getElementById("menu-grid");
  if (!container) return;
  container.innerHTML = "";
  menuItems.forEach(item => {
    const name = currentLang === 'en' ? item.nameEn : item.nameIt;
    const card = document.createElement("div");
    card.className = "menu-card";
    card.innerHTML = `
        <div style="font-size:2rem;">${item.emoji}</div>
        <h3>${name}</h3>
        <div class="price">$${item.price.toFixed(2)}</div>
        <button class="add-btn" data-id="${item.id}"><i class="fas fa-plus-circle"></i> ${currentLang === 'en' ? 'Add' : 'Aggiungi'}</button>
      `;
    container.appendChild(card);
  });
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.getAttribute('data-id'));
      const found = menuItems.find(i => i.id === id);
      if (found) {
        const itemName = currentLang === 'en' ? found.nameEn : found.nameIt;
        addToCart({ ...found, displayName: itemName });
      }
    });
  });
}

function renderEvents() {
  const container = document.getElementById("events-calendar");
  if (!container) return;
  container.innerHTML = "";
  eventsData.forEach(ev => {
    const title = currentLang === 'en' ? ev.titleEn : ev.titleIt;
    const desc = currentLang === 'en' ? ev.descEn : ev.descIt;
    const card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `<div class="event-date"><i class="far fa-calendar-alt"></i> ${ev.date}</div>
        <div class="event-title">${title}</div><div class="event-desc">${desc}</div>
        <div style="margin-top:12px;"><i class="fas fa-music"></i> ${currentLang === 'en' ? 'Free entry · RSVP at café' : 'Ingresso libero · RSVP al caffè'}</div>`;
    container.appendChild(card);
  });
}

function addToCart(menuItemWithDisplay) {
  const existing = cart.find(item => item.id === menuItemWithDisplay.id && !item.isFreebie);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: menuItemWithDisplay.id, name: menuItemWithDisplay.displayName, price: menuItemWithDisplay.price, quantity: 1, isFreebie: false });
  }
  renderCart();
  showToast(`➕ ${menuItemWithDisplay.displayName} ${translations[currentLang].addToast}`);
}

function renderCart() {
  const cartList = document.getElementById("cart-items-list");
  const totalSpan = document.getElementById("cart-total");
  const t = translations[currentLang];
  if (!cartList) return;
  if (cart.length === 0) {
    cartList.innerHTML = `<li style="text-align:center; color:#9B7B5C;"><i class="fas fa-coffee"></i> ${t.emptyCart}</li>`;
    if (totalSpan) totalSpan.innerHTML = `${t.totalPrefix} $0.00`;
    activeDiscount = 0;
    return;
  }
  cartList.innerHTML = "";
  cart.forEach((item, idx) => {
    const li = document.createElement("li");
    li.innerHTML = `<span><strong>${item.name}</strong> x${item.quantity}</span>
        <span>$${(item.price * item.quantity).toFixed(2)} <button class="remove-item" data-index="${idx}"><i class="fas fa-trash-alt"></i></button></span>`;
    cartList.appendChild(li);
  });
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(btn.getAttribute('data-index'));
      if (!isNaN(idx) && cart[idx]) { cart.splice(idx, 1); if (cart.length === 0) activeDiscount = 0; renderCart(); showToast(t.removeToast); }
    });
  });
  const { subtotal, discount, total } = getCartTotalWithDiscount();
  if (discount > 0) totalSpan.innerHTML = `${t.subtotalPrefix} $${subtotal.toFixed(2)}<br>${t.discountPrefix} -$${discount.toFixed(2)}<br><strong>${t.totalPrefix} $${total.toFixed(2)}</strong>`;
  else totalSpan.innerHTML = `<strong>${t.totalPrefix} $${total.toFixed(2)}</strong>`;
}

function getCartTotalWithDiscount() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let discount = activeDiscount;
  let finalTotal = subtotal - discount;
  if (finalTotal < 0) finalTotal = 0;
  return { subtotal, discount: activeDiscount, total: finalTotal };
}

function addLoyaltyPointsFromOrder(totalAmount) {
  if (totalAmount > 0) {
    const pointsEarned = Math.floor(totalAmount * POINTS_PER_DOLLAR);
    loyaltyPoints += pointsEarned;
    saveLoyalty();
    let msg = translations[currentLang].pointsEarnedToast.replace("{points}", pointsEarned);
    showToast(msg);
  }
}

function checkout() {
  const t = translations[currentLang];
  if (cart.length === 0) { showToast(t.emptyCart); return; }
  const { total } = getCartTotalWithDiscount();
  if (total > 0) addLoyaltyPointsFromOrder(total);
  cart = []; activeDiscount = 0;
  renderCart();
  showToast(t.orderPlaced);
}

function redeemPoints() {
  const t = translations[currentLang];
  if (loyaltyPoints >= 200) {
    if (cart.length > 0) {
      if (activeDiscount === 0) {
        activeDiscount = 6.0;
        loyaltyPoints -= 200;
        saveLoyalty();
        renderCart();
        showToast(t.redeemSuccess);
      } else showToast(t.discountExists);
    } else {
      cart.push({ id: 'freebie_' + Date.now(), name: currentLang === 'en' ? "Free Reward Drink" : "Bevanda Premio Gratuita", price: 0, quantity: 1, isFreebie: true });
      loyaltyPoints -= 200;
      saveLoyalty();
      renderCart();
      showToast(t.redeemFreeAdded);
    }
  } else showToast(t.redeemFail);
}

function loadLoyalty() { const stored = localStorage.getItem("roastery_loyalty_points"); loyaltyPoints = (stored !== null && !isNaN(parseInt(stored))) ? parseInt(stored) : 0; updateLoyaltyUI(); }
function saveLoyalty() { localStorage.setItem("roastery_loyalty_points", loyaltyPoints); updateLoyaltyUI(); }
function updateLoyaltyUI() {
  document.getElementById("loyalty-points").innerText = loyaltyPoints;
  let percent = Math.min(100, (loyaltyPoints / 500) * 100);
  document.getElementById("progress-fill").style.width = percent + "%";
  const t = translations[currentLang];
  const rewardMsg = document.getElementById("next-reward-msg");
  if (loyaltyPoints >= 500) rewardMsg.innerHTML = "🎉 VIP unlocked! 10% off all orders!";
  else if (loyaltyPoints >= 200) rewardMsg.innerHTML = "✅ " + (currentLang === 'en' ? "You have enough points to redeem a free drink! (200 pts)" : "Punti sufficienti per riscattare una bevanda gratis! (200 pt)");
  else { let needed = 200 - loyaltyPoints; rewardMsg.innerHTML = `✨ ${currentLang === 'en' ? `Earn ${needed} more points` : `Guadagna altri ${needed} punti`} ${currentLang === 'en' ? 'for a free latte' : 'per un latte gratis'}`; }
}

function showToast(msg) { const toast = document.getElementById("toast-message"); toast.innerText = msg; toast.style.opacity = "1"; clearTimeout(window.toastTimeout); window.toastTimeout = setTimeout(() => toast.style.opacity = "0", 2300); }
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle"); const nav = document.getElementById("navLinks");
  if (toggle && nav) { toggle.addEventListener("click", () => { nav.classList.toggle("open"); const icon = toggle.querySelector("i"); if (icon) icon.classList.toggle("fa-times"); if (!nav.classList.contains("open") && icon) icon.classList.add("fa-bars"); if (nav.classList.contains("open") && icon) icon.classList.remove("fa-bars"); }); nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { nav.classList.remove("open"); const icon = toggle.querySelector("i"); if (icon) { icon.classList.remove("fa-times"); icon.classList.add("fa-bars"); } })); }
}
function toggleLanguage() { currentLang = currentLang === 'en' ? 'it' : 'en'; updateUIByLang(); }
function init() { loadLoyalty(); initMobileMenu(); updateUIByLang(); document.getElementById("checkout-btn")?.addEventListener("click", checkout); document.getElementById("redeem-btn")?.addEventListener("click", redeemPoints); document.getElementById("langToggleBtn")?.addEventListener("click", toggleLanguage); }
init();