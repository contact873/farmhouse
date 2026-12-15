document.getElementById('year').textContent = new Date().getFullYear();

const products = [
  { name: 'Tomatoes', emoji: '🍅', desc: 'Vine-ripened, juicy and sweet.', price: 'Rs. 120/kg', tag: 'In season' },
  { name: 'Spinach', emoji: '🥬', desc: 'Tender baby leaves, freshly cut.', price: 'Rs. 80/bunch', tag: 'Fresh today' },
  { name: 'Strawberries', emoji: '🍓', desc: 'Sweet, fragrant, picked at dawn.', price: 'Rs. 350/box', tag: 'Limited' },
  { name: 'Carrots', emoji: '🥕', desc: 'Crunchy, earthy, and sweet.', price: 'Rs. 90/kg', tag: 'In season' },
  { name: 'Bell Peppers', emoji: '🫑', desc: 'Crisp red, yellow and green.', price: 'Rs. 200/kg', tag: 'Fresh' },
  { name: 'Potatoes', emoji: '🥔', desc: 'Earth-grown, hearty and versatile.', price: 'Rs. 60/kg', tag: 'Staple' },
  { name: 'Cucumbers', emoji: '🥒', desc: 'Cool, crisp and refreshing.', price: 'Rs. 70/kg', tag: 'Fresh' },
  { name: 'Coriander', emoji: '🌿', desc: 'Aromatic herbs for every dish.', price: 'Rs. 40/bunch', tag: 'Aromatic' },
];

const grid = document.getElementById('productGrid');
products.forEach((p) => {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-thumb">${p.emoji}</div>
    <div class="product-body">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="product-meta">
        <span class="price">${p.price}</span>
        <span class="product-tag">${p.tag}</span>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

// Mobile menu
const toggle = document.getElementById('menuToggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => links.classList.remove('open')));

// Contact form
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  status.textContent = `Thanks ${data.name}! We'll be in touch soon. (Demo — connect a backend to send.)`;
  form.reset();
});
