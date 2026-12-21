document.addEventListener('DOMContentLoaded', function () {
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

  const smartRingDescriptions = {
    "Rose Smart Ring":   "A luxury rose gold smart ring combining elegant crystals with advanced health tracking.",
    "Gold Smart Ring":   "A premium gold smart ring designed to track your health, sleep and activity in style.",
    "Silver Smart Ring": "A sleek silver smart ring with smart sensors, modern design and everyday wellness tracking.",
  };

  const urlParams = new URLSearchParams(window.location.search);
  const product   = products.find(p => p.id == urlParams.get('id'));

  if (product) {
    document.title = `LUME – ${product.name}`;
    document.getElementById('breadcrumbName').textContent = product.name;
    document.getElementById('product-container').innerHTML = `
      <div class="product-layout">
        <div class="product-image-wrap">
          <span class="image-badge">${product.collections}</span>
          <img src="${product.img}" alt="${product.name}">
        </div>
        <div class="product-info">
          <p class="collection-label">${product.collections} Collection</p>
          <h1>${product.name}</h1>
          <p class="price-tag">€${product.price}</p>
          <div class="gold-separator"></div>
          <div class="detail-row"><span class="detail-label">Type</span><span class="detail-value">${product.type}</span></div>
          <div class="detail-row"><span class="detail-label">Colour</span><span class="detail-value">${product.color}</span></div>
          <div class="detail-row"><span class="detail-label">Materials</span><span class="detail-value">${product.informations}</span></div>
          <div class="description">
            ${smartRingDescriptions[product.name] || `A signature piece from the ${product.collections} collection, crafted to blend timeless elegance with modern refinement. Made with care to accompany every special moment.`}
          </div>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
          <button class="wishlist-btn">♡ &nbsp; Add to Wishlist</button>
          <p class="cart-feedback" id="cartFeedback"></p>
        </div>
      </div>`;
  } else {
    document.getElementById('product-container').innerHTML =
      '<p style="text-align:center;padding:80px;color:var(--mid);font-style:italic;">Product not found.</p>';
  }

  function addToCart(productId) {
    const p = products.find(x => x.id === productId);
    if (!p) return;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const idx = cart.findIndex(x => x.id === productId);
    if (idx !== -1) cart[idx].quantity += 1;
    else cart.push({ ...p, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    const fb = document.getElementById('cartFeedback');
    fb.textContent = '✦ Successfully added to cart';
    setTimeout(() => { fb.textContent = ''; }, 2500);
  }
});
