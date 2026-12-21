  const products = [
    { id: 1,  name: 'Ortyx Necklace',          informations: "Pyramid cut, Gold-tone plating",                              price: 160, color: 'Gold',   type: 'Necklace',  collections: "Ortyx",   img: "../image/collier-ortyx.webp" },
    { id: 2,  name: 'Stila Bracelet',           informations: "Round cut, Gold-tone plating",                                price: 230, color: 'Green',  type: "Bracelet",  collections: "Stila",   img: "../image/braceletstila.avif" },
    { id: 3,  name: 'Angelic Set',              informations: "Cushion cut, Gold-tone plating",                              price: 155, color: 'Silver', type: 'Necklace',  collections: "Angelic", img: "../image/parureangelic.avif" },
    { id: 4,  name: 'Stila Necklace',           informations: "Pear cut, Gold-tone plating",                                 price: 95,  color: 'Green',  type: 'Necklace',  collections: "Stila",   img: "../image/collierstila.avif" },
    { id: 5,  name: 'Ortyx Cocktail Ring',      informations: "Various sizes, Gold-tone plating",                            price: 155, color: 'Gold',   type: "Ring",      collections: "Ortyx",   img: "../image/bagueortyx.avif" },
    { id: 6,  name: 'Ortyx Hoop Earrings',      informations: "Small hoops, Gold-tone plating",                              price: 115, color: 'Gold',   type: "Earrings",  collections: "Ortyx",   img: "../image/anneauxortyx.avif" },
    { id: 7,  name: 'Millenia Bracelet',        informations: "Oversized crystals, Octagon cut, Purple, Rhodium plating",   price: 130, color: 'Purple', type: "Bracelet",  collections: "Millenia",img: "../image/colliermillenia.avif" },
    { id: 8,  name: 'Sky Hoop Earrings',        informations: "White gold, Topaz, Zirconia",                                 price: 139, color: 'Blue',   type: "Earrings",  collections: "Sky",     img: "../image/anneauxtopaze.jpg" },
    { id: 9,  name: 'Flawyr Necklace',          informations: "18k yellow gold with red Ruby",                               price: 563, color: 'Red',    type: "Necklace",  collections: "Flawyr",  img: "../image/collierflawyr.jpg" },
    { id: 10, name: 'Ortyx Bracelet',           informations: "Cushion cut, Gold-tone plating",                              price: 350, color: 'Gold',   type: "Bracelet",  collections: "Ortyx",   img: "../image/braceletortyx.avif" },
    { id: 11, name: 'Sky Necklace',             informations: "White gold, Topaz, Zirconia",                                 price: 169, color: 'Blue',   type: "Necklace",  collections: "Sky",     img: "../image/coliertopaze.webp" },
    { id: 12, name: 'Angelic Ring',             informations: "Cushion cut, Gold-tone plating",                              price: 155, color: 'Silver', type: "Ring",      collections: "Angelic", img: "../image/bagueangelic.avif" },
    { id: 13, name: 'Angelic Drop Earrings',    informations: "Round cut, Rhodium plating",                                  price: 125, color: 'Silver', type: "Earrings",  collections: "Angelic", img: "../image/anneauxangelic.avif" },
    { id: 14, name: 'Sky Pendant',              informations: "White gold, Topaz",                                           price: 79,  color: 'Blue',   type: "Necklace",  collections: "Sky",     img: "../image/pendantiftopaze.jpg" },
    { id: 15, name: 'Flawyr Bracelet',          informations: "18k rose gold with Ruby and Diamond",                         price: 445, color: 'Red',    type: "Bracelet",  collections: "Flawyr",  img: "../image/bagueflawyr.jpg" },
    { id: 16, name: 'Millenia Stud Earrings',   informations: "Octagon cut, Purple, Rhodium plating",                        price: 60,  color: 'Purple', type: "Earrings",  collections: "Millenia",img: "../image/bouclemillenia.avif" },
    { id: 17, name: 'Angelic Bracelet',         informations: "Round cut, Rhodium plating",                                  price: 155, color: 'Silver', type: "Bracelet",  collections: "Angelic", img: "../image/braceletangelic.avif" },
    { id: 18, name: 'Stila Ring',               informations: "Rectangular cut, Gold-tone plating",                          price: 115, color: 'Green',  type: "Ring",      collections: "Stila",   img: "../image/baguestila.avif" },
    { id: 19, name: 'Stila Drop Earrings',      informations: "Pear cut, Gold-tone plating",                                 price: 115, color: 'Green',  type: "Earrings",  collections: "Stila",   img: "../image/anneauxstila.avif" },
    { id: 21, name: 'Sky Ring',                 informations: "White gold, Topaz, Zirconia",                                 price: 159, color: 'Blue',   type: "Ring",      collections: "Sky",     img: "../image/baguetopaze.jpg" },
    { id: 22, name: 'Flawyr Drop Earrings',     informations: "Round cut, Red zircon leaf, Ruby",                                        price: 445, color: 'Red',    type: "Earrings",   collections: "Flawyr",     img: "../image/boucleflawyr.jpg" },
    { id: 23, name: 'Rose Smart Ring',          informations: "Stainless steel, transparent crystals, inner hypoallergenic resin", price: 499, color: 'Rose',   type: "Smart Ring", collections: "Smart Ring", img: "../image/rosesmartring.jpg" },
    { id: 24, name: 'Gold Smart Ring',          informations: "Stainless steel, transparent crystals, inner hypoallergenic resin",    price: 529, color: 'Gold',   type: "Smart Ring", collections: "Smart Ring", img: "../image/goldsmartring.jpg" },
    { id: 25, name: 'Silver Smart Ring',        informations: "Stainless steel, transparent crystals, inner hypoallergenic resin", price: 489, color: 'Silver', type: "Smart Ring", collections: "Smart Ring", img: "../image/silversmartring.jpg" },
  ];
const typeMap  = { "Necklace": "Collier", "Earrings": "Boucles d'oreilles", "Ring": "Bague", "Bracelet": "Bracelet", "Smart Ring": "Smart Ring" };
const colorMap = { "Blue": "Bleu", "Gold": "Doré", "Silver": "Argent", "Green": "Vert", "Red": "Rouge", "Purple": "Violet", "Rose": "Rose" };

function displayProducts(list) {
  const container = document.getElementById('product-container');
  container.innerHTML = '';
  if (list.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:var(--mid);padding:40px;width:100%;font-style:italic;">No products found.</p>';
    return;
  }
  list.forEach(p => {
    const el = document.createElement('div');
    el.className = 'product';
    el.innerHTML = `
      <span class="collection-badge">${p.collections}</span>
      <img src="${p.img}" alt="${p.name}" onclick="redirectToProduct(${p.id})">
      <h3>${p.name}</h3>
      <p class="info">${p.informations}</p>
      <p class="price">€${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(el);
  });
}

function redirectToProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

function filterProducts() {
  let filtered = [...products];
  const typeVal  = document.getElementById('typeFilter').value;
  const colorVal = document.getElementById('colorFilter').value;
  const colVal   = document.getElementById('collectionFilter').value;
  if (typeVal)  filtered = filtered.filter(p => p.type === (typeMap[typeVal] || typeVal));
  if (colorVal) filtered = filtered.filter(p => p.color === (colorMap[colorVal] || colorVal));
  if (colVal)   filtered = filtered.filter(p => p.collections === colVal);
  displayProducts(filtered);
}

function searchProducts() {
  const term = document.querySelector('.search-wrapper input').value.toLowerCase();
  displayProducts(products.filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.informations.toLowerCase().includes(term) ||
    p.collections.toLowerCase().includes(term)
  ));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(() => { t.style.display = 'none'; }, 2800);
}

function addToCart(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const idx = cart.findIndex(x => x.id === productId);
  if (idx !== -1) cart[idx].quantity += 1;
  else cart.push({ ...p, quantity: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  showToast(`✦ "${p.name}" added to cart`);
}

function setCookie(n, v, d) {
  const date = new Date();
  date.setTime(date.getTime() + d * 86400000);
  document.cookie = `${n}=${v};expires=${date.toUTCString()};path=/`;
}
function getCookie(n) {
  const eq = n + '=';
  return document.cookie.split(';').map(c => c.trim()).find(c => c.startsWith(eq))?.substring(eq.length) || null;
}
function showCookieConsent() {
  if (!getCookie('cookiesAccepted')) {
    const ok = confirm("This site uses cookies to enhance your experience. Do you accept?");
    setCookie('cookiesAccepted', ok ? 'true' : 'false', 365);
  }
}
function openPopup()  { document.getElementById('promoPopup').style.display = 'block'; }
function closePopup() { document.getElementById('promoPopup').style.display = 'none'; }

window.onload = showCookieConsent;
document.addEventListener('DOMContentLoaded', () => {
  displayProducts(products);
  setTimeout(openPopup, 1800);
});
