// Products array with optional new/discount flags
const products = [
  {id:1,name:"Classic White Sneakers",price:25000,img:"photos/Casual Sneakers For Men & Women.jpeg",category:"Shoes",new:true,discount:0},
  {id:2,name:"Luxury Gold Necklace",price:35000,img:"photos/black thimbarland.jpg",category:"Women",new:false,discount:10},
  {id:3,name:"Female Bagi Jeans",price:20000,img:"photos/female bagi jeans.jpg",category:"Jeans",new:true,discount:0},
  {id:4,name:"Female Bagi White Jeans",price:30000,img:"photos/female bagi white jeans.jpg",category:"Jeans",new:false,discount:15},
  {id:5,name:"Men Shoes Sneakers",price:70000,img:"photos/men can.jpg",category:"Shoes",new:false,discount:5},
  {id:6,name:"Men Fashionable Shoe",price:80000,img:"photos/men fashionable shoe.jpg",category:"Shoes",new:false,discount:0},
  {id:7,name:"Men Jugas Jeans",price:45000,img:"photos/men jugas.jpg",category:"Jeans",new:false,discount:20},
  {id:8,name:"Men White Canvas",price:40000,img:"photos/men white canvas.jpg",category:"Shoes",new:true,discount:0},
  {id:9,name:"Men Yellow Shoe",price:30000,img:"photos/men yellow shoe.jpg",category:"Shoes",new:false,discount:10},
  {id:10,name:"Original Black Shoe",price:50000,img:"photos/origanal black shoe.jpg",category:"Shoes",new:false,discount:0},
  {id:11,name:"White Men Shoe",price:55000,img:"photos/white men shoe.jpg",category:"Shoes",new:true,discount:0},
  {id:12,name:"Wunmzy Bagi Female Jeans",price:30000,img:"photos/wunmzy bagi famale jeans.jpg",category:"Jeans",new:false,discount:5},
  {id:13,name:"Fashion Original Sneakers",price:54736000,img:"photos/fashion origanl sneakers.jpeg",category:"Shoes",new:false,discount:0},
  {id:14,name:"Mens Shoes Sneaker",price:33376000,img:"photos/mens shoes snaeker, man.webp",category:"Shoes",new:false,discount:0},
  {id:15,name:"Women Designer Shoe",price:36593000,img:"photos/women designer shoe.jpeg",category:"Women",new:true,discount:0},
  {id:16,name:"Men Brown Sneakers",price:36593000,img:"photos/men brown sneakers.jpeg",category:"Shoes",new:false,discount:0},
  {id:17,name:"New Luxury",price:45780000,img:"photos/new luxury.jpeg",category:"Women",new:true,discount:0},
  {id:18,name:"Men Jeans",price:41611000,img:"photos/men jeans.jpeg",category:"Jeans",new:false,discount:0},
  {id:19,name:"Men's Jeans Replay Original",price:36593000,img:"photos/Men' Jeans Replay Original.jpeg",category:"Jeans",new:false,discount:10},
  {id:20,name:"Best Unisex Sneakers",price:36593000,img:"photos/Best Unisex Sneakers.jpeg",category:"Shoes",new:true,discount:0},
  {id:21,name:"Explore Men's Jeans",price:33594000,img:"photos/Explore Men's Jeans.jpeg",category:"Jeans",new:false,discount:0}
];

let cart = [];
const productListEl = document.getElementById('productList');
const cartItemsEl = document.getElementById('cartItems');
const countEl = document.getElementById('count');
const cartDrawer = document.getElementById('cartDrawer');
const toastEl = document.getElementById('toast');
const subtotalEl = document.getElementById('subtotal');
const showingCountEl = document.getElementById('showingCount');

function formatNaira(n) {
  return n.toLocaleString();
}

// Display Products
function showProducts(list = products) {
  productListEl.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    let badgeHtml = '';
    if(p.new) badgeHtml = '<div class="badge" style="background:#00b894">NEW</div>';
    else if(p.discount) badgeHtml = `<div class="badge" style="background:#ff6b6b">${p.discount}% OFF</div>`;

    div.innerHTML = `
      <div style="position:relative;width:100%;">
        ${badgeHtml}
        <div class="img-wrap"><img src="${p.img}" alt="${p.name}" onerror="this.src='https://source.unsplash.com/600x600/?clothes,apparel'"/></div>
      </div>
      <div class="title">${p.name}</div>
      <div class="rating">★★★★★</div>
      <div class="price">₦${formatNaira(p.price)}</div>
      <div class="actions">
        <button class="btn-add" onclick="addToCart(${p.id})">Add to Cart</button>
        <button class="btn-buy" onclick="buyNow(${p.id})">Buy</button>
      </div>
    `;
    productListEl.appendChild(div);
  });
  showingCountEl.textContent = list.length;
}

// Cart Functions
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if(!p) return;
  cart.push(p);
  updateCartUI();
  showToast(`✔ Added ${p.name}`);
}

function buyNow(id) {
  addToCart(id);
  setTimeout(() => { toggleCart(); payWithPaystack(); }, 400);
}

function removeItem(i) { cart.splice(i,1); updateCartUI(); showToast('Item removed'); }
function clearCart() { cart = []; updateCartUI(); showToast('Cart cleared'); }

function updateCartUI() {
  countEl.innerText = cart.length;
  cartItemsEl.innerHTML = '';
  if(cart.length === 0) {
    cartItemsEl.innerHTML = '<p style="color:#666">Your cart is empty.</p>';
    subtotalEl.innerText = 'Total: ₦0';
    return;
  }
  let total = 0;
  cart.forEach((it,i) => {
    total += it.price;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${it.img}" onerror="this.src='https://source.unsplash.com/120x120/?product'"/>
      <div class="meta">
        <div style="font-weight:800">${it.name}</div>
        <div style="color:#666;margin-top:6px">₦${formatNaira(it.price)}</div>
      </div>
      <div><button style="background:none;border:none;color:#e23b3b;font-weight:800" onclick="removeItem(${i})">✖</button></div>
    `;
    cartItemsEl.appendChild(el);
  });
  subtotalEl.innerText = 'Total: ₦' + formatNaira(total);
}

function toggleCart() { cartDrawer.classList.toggle('open'); }
function showToast(msg='', duration=1400) { toastEl.textContent = msg; toastEl.classList.add('show'); setTimeout(()=>toastEl.classList.remove('show'), duration); }

function searchProducts() {
  const q = document.getElementById('mainSearch').value.trim().toLowerCase();
  const cat = document.getElementById('catSelect').value;
  let list = products.filter(p => p.name.toLowerCase().includes(q));
  if(cat && cat !== 'All') list = list.filter(x => x.category === cat);
  showProducts(list);
}

function filterCategory(cat, el) {
  document.querySelectorAll('.nav-cats a').forEach(a => a.classList.remove('active'));
  if(el) el.classList.add('active');
  if(cat === 'All') showProducts();
  else showProducts(products.filter(p => p.category === cat));
}

// Paystack Checkout
function payWithPaystack() {
  if(cart.length === 0) { showToast('Your cart is empty!'); return; }
  const total = cart.reduce((s,i)=>s+i.price,0);
  var handler = PaystackPop.setup({
    key:'YOUR_PUBLIC_KEY',
    email:'customer@example.com',
    amount: total*100,
    currency:'NGN',
    ref: ''+Math.floor(Math.random()*1000000000+1),
    callback: function(response){ showToast('Payment successful — Ref: '+response.reference); cart=[]; updateCartUI(); },
    onClose: function(){ showToast('Payment cancelled'); }
  });
  handler.openIframe();
}

// Carousel
let carouselIndex = 0;
const carouselTrack = document.getElementById('carouselTrack');
const carouselDots = document.getElementById('carouselDots');
const dealsContainer = document.getElementById('dealsContainer');
let carouselInterval;

function renderCarousel() {
  carouselTrack.innerHTML = '';
  carouselDots.innerHTML = '';
  products.forEach((p,i) => {
    const img = document.createElement('img'); img.src = p.img; carouselTrack.appendChild(img);
    const dot = document.createElement('div'); dot.className = 'dot'; dot.onclick = () => goToSlide(i);
    carouselDots.appendChild(dot);
  });
  updateCarousel();
  startCarouselAuto();
}

function updateCarousel() {
  carouselTrack.style.transform = `translateX(-${carouselIndex*100}%)`;
  document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active', i===carouselIndex));
  const p = products[carouselIndex];
  let badgeHtml = p.new ? '<div style="color:#00b894;font-weight:800;margin-bottom:4px">NEW</div>' :
                  p.discount ? `<div style="color:#ff6b6b;font-weight:800;margin-bottom:4px">${p.discount}% OFF</div>` : '';
  dealsContainer.innerHTML = `<img src="${p.img}" style="width:100%;border-radius:8px;object-fit:cover;margin-bottom:10px">
  ${badgeHtml}
  <div style="font-weight:800">${p.name}</div>
  <div style="color:#666;margin-top:4px">₦${formatNaira(p.price)}</div>`;
}

function nextSlide(){ carouselIndex=(carouselIndex+1)%products.length; updateCarousel(); resetCarouselAuto(); }
function prevSlide(){ carouselIndex=(carouselIndex-1+products.length)%products.length; updateCarousel(); resetCarouselAuto(); }
function goToSlide(i){ carouselIndex=i; updateCarousel(); resetCarouselAuto(); }
function startCarouselAuto(){ carouselInterval=setInterval(nextSlide,5000); }
function resetCarouselAuto(){ clearInterval(carouselInterval); startCarouselAuto(); }

// DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  showProducts();
  updateCartUI();
  renderCarousel();

  document.getElementById('searchBtn').addEventListener('click', searchProducts);
  document.querySelectorAll('.nav-cats a').forEach(a => {
    a.addEventListener('click', (e) => { e.preventDefault(); filterCategory(a.dataset.cat, a); });
  });
  document.querySelectorAll('.cat-list a').forEach(a => {
    a.addEventListener('click', (e) => { e.preventDefault(); filterCategory(a.dataset.cat); });
  });
  document.querySelector('.cart-btn').addEventListener('click', toggleCart);
  document.querySelector('.checkout').addEventListener('click', payWithPaystack);
  document.querySelector('.clear').addEventListener('click', clearCart);
});
