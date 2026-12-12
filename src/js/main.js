document.addEventListener('DOMContentLoaded', () => {

  // Product data - all categories use actual reference images
  const products = [
    {
      id: 1,
      name: 'Imperial Football Jersey',
      category: 'jerseys',
      price: 12900,
      image: 'src/assets/images/jersey_101d7b8c-f3cb-4dd2-abb5-9a990389814b.webp',
      description: 'Premium football jersey inspired by modern streetwear. Bold silhouette with understated luxury detailing.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Ivory']
    },
    {
      id: 2,
      name: 'Aesthetic Football Jersey',
      category: 'jerseys',
      price: 12900,
      image: 'src/assets/images/jersey_6afbbadf-c3d5-4c16-a2c3-725c2793648a.webp',
      description: 'Contemporary football jersey with refined proportions. Engineered for individual expression.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Cream', 'Muted Gold']
    },
    {
      id: 3,
      name: 'Legacy Football Jersey',
      category: 'jerseys',
      price: 12900,
      image: 'src/assets/images/jersey_a52b92b0-8e4e-4fc9-b633-20e688f1810a.webp',
      description: 'Streetwear-meets-luxury football jersey. Premium craftsmanship throughout.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Cream']
    },
    {
      id: 4,
      name: 'Oversized YAZ Hoodie',
      category: 'hoodies',
      price: 18900,
      image: 'src/assets/images/hoodies.png',
      description: 'Premium streetwear hoodie with oversized fit. Soft-touch fabric with distinctive YAZ detailing.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Black', 'Ivory', 'Cream']
    },
    {
      id: 5,
      name: 'YAZ Sneaker',
      category: 'sneakers',
      price: 22900,
      image: 'src/assets/images/sneakers.webp',
      description: 'Footwear engineered like architecture. Premium materials with clean lines.',
      sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
      colors: ['Black', 'White']
    },
    {
      id: 6,
      name: 'YAZ Cap',
      category: 'caps',
      price: 5900,
      image: 'src/assets/images/caps.webp',
      description: 'Minimalist editorial cap. Clean visibility of logos and design details.',
      sizes: ['One Size'],
      colors: ['Black', 'Ivory']
    },
    {
      id: 7,
      name: 'YAZ Quarter Zip',
      category: 'quarter-zips',
      price: 16900,
      image: 'src/assets/images/quarter_zip.webp',
      description: 'Refined contemporary luxury. Clean product composition with premium typography.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Cream', 'Muted Gold']
    },
    {
      id: 8,
      name: 'Couture Football Jersey',
      category: 'jerseys',
      price: 14900,
      image: 'src/assets/images/jersey_f7c8fcc4-d202-4088-90fb-a05088e29a4a.webp',
      description: 'Elevated football jersey with couture precision. Pitch meets runway.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'White']
    },
    {
      id: 9,
      name: 'Elite Football Jersey',
      category: 'jerseys',
      price: 14900,
      image: 'src/assets/images/jersey_d20d4c88-1b8a-4bd6-ae7f-bc617be3d5f0.webp',
      description: 'Street-inspired editorial layout. Distinctive design throughout.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Cream', 'Black']
    },
    {
      id: 10,
      name: 'Legacy Football Jersey II',
      category: 'jerseys',
      price: 14900,
      image: 'src/assets/images/jersey_e833610a-bb6d-4530-9a92-7fb869e7b546.webp',
      description: 'Modern streetwear rooted in culture. Premium craftsmanship.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Ivory']
    }
  ];

  const CATEGORY_DATA = {
    jerseys: { background: '#0a0a0a', name: 'Football Jerseys' },
    hoodies: { background: '#f5f0e6', name: 'Hoodies' },
    sneakers: { background: '#0a0a0a', name: 'Sneakers' },
    caps: { background: '#f5f0e6', name: 'Caps' },
    'quarter-zips': { background: '#0a0a0a', name: 'Quarter-Zips' }
  };

  const FORMAT_CES = (price) => new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', minimumFractionDigits: 0 }).format(price);

  // DOM elements
  const heroCategorySwitcher = document.getElementById('heroCategorySwitcher');
  const heroProducts = document.getElementById('heroProducts');
  const heroBg = document.getElementById('heroBg');
  const heroTitle = document.getElementById('hero-title');
  const collectionsGrid = document.getElementById('collectionsGrid');
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  const allProductsGrid = document.getElementById('allProductsGrid');
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const cartBtn = document.getElementById('cartBtn');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose = document.getElementById('cartClose');
  const cartCountEl = document.getElementById('cartCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  // Cart state
  let cart = [];

  // Build hero category switcher buttons
  Object.entries(CATEGORY_DATA).forEach(([category, data], index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `category-btn ${index === 0 ? 'active' : ''}`;
    btn.dataset.category = category;
    btn.textContent = data.name;
    heroCategorySwitcher.appendChild(btn);
  });

  // Inject hero products - multiple floating products in fanned composition
  function renderHeroProducts(category) {
    const data = CATEGORY_DATA[category];
    heroBg.style.backgroundColor = data.background;
    heroProducts.innerHTML = '';
    heroTitle.textContent = `THE IMPERIAL AESTHETIC - ${data.name}`;

    // Get products for this category
    const categoryProducts = products.filter(p => p.category === category);

    // Render 3-4 products in a fanned composition
    const numProducts = Math.min(4, categoryProducts.length);
    const productsToShow = categoryProducts.slice(0, numProducts);

    productsToShow.forEach((product, index) => {
      const img = document.createElement('img');
      img.src = product.image;
      img.alt = `${product.name} product`;
      img.className = 'hero-product';
      img.dataset.productId = product.id;

      // Calculate position: fanned arrangement with different rotations, sizes, and depths
      const angle = (index / (numProducts - 1)) * Math.PI * 0.6 - Math.PI * 0.3; // spread across 120deg
      const distance = 200 + index * 50; // increasing distance
      const rotation = index * 15 - 15; // alternating rotations
      const scale = 1 - index * 0.1; // decreasing size

      img.style.position = 'absolute';
      img.style.left = `50%`;
      img.style.top = `50%`;
      img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;
      img.style.width = `${120 + index * 20}px`;
      img.style.height = 'auto';
      img.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      img.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.4)`;
      img.style.objectFit = 'contain';

      // Add subtle float animation keyframes will be handled by CSS
      // Add on mouse hover to lift the product
      img.addEventListener('mouseenter', () => {
        img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale + 0.15})`;
        img.style.boxShadow = `0 30px 60px rgba(0, 0, 0, 0.5)`;
      });
      img.addEventListener('mouseleave', () => {
        img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;
        img.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.4)`;
      });

      heroProducts.appendChild(img);
    });

    // Position the container for fan effect
    heroProducts.style.transform = 'translate(-50%, -50%)';
  }

  renderHeroProducts('jerseys');

  // Hero category click handlers
  heroCategorySwitcher.addEventListener('click', (e) => {
    if (!e.target.matches('.category-btn')) return;
    heroCategorySwitcher.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderHeroProducts(e.target.dataset.category);
  });

  // Render product card
  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.category = product.category;
    card.dataset.id = String(product.id);
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" class="product-img">
        <button class="btn-quick-view" aria-label="Quick view ${product.name}">View</button>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${FORMAT_CES(product.price)}</p>
        <div class="product-actions">
          <button class="btn-add btn-add-product" data-id="${product.id}" aria-label="Add ${product.name} to cart">
            Add to Cart
          </button>
        </div>
      </div>
    `;
    return card;
  }

  // Render collections section (one representative card per category)
  function renderCollections() {
    const categoryReps = {};
    products.forEach(p => {
      if (!categoryReps[p.category]) categoryReps[p.category] = p;
    });
    // Sort by category priority: jerseys, hoodies, sneakers, caps, quarter-zips
    const categoryOrder = { jerseys: 1, hoodies: 2, sneakers: 3, caps: 4, 'quarter-zips': 5 };
    Object.values(categoryReps).sort((a, b) => (categoryOrder[a.category] || 99) - (categoryOrder[b.category] || 99))
      .forEach(p => {
        const card = createProductCard(p);
        card.dataset.category = p.category;
        card.dataset.id = String(p.id);
        collectionsGrid.appendChild(card);
      });
  }

  // Render new arrivals (latest products)
  function renderNewArrivals() {
    const latest = products.slice(0, 4);
    latest.forEach(p => {
      const card = createProductCard(p);
      card.dataset.category = p.category;
      card.dataset.id = String(p.id);
      newArrivalsGrid.appendChild(card);
    });
  }

  // Render all products
  function renderAllProducts() {
    products.forEach(p => {
      const card = createProductCard(p);
      card.dataset.category = p.category;
      card.dataset.id = String(p.id);
      allProductsGrid.appendChild(card);
    });
  }

  renderCollections();
  renderNewArrivals();
  renderAllProducts();

  // Mobile navigation toggle
  menuBtn.addEventListener('click', () => {
    const expanded = navLinks.classList.toggle('active');
    menuBtn.setAttribute('aria-expanded', expanded);
  });

  // Add to cart
  document.addEventListener('click', (e) => {
    if (e.target.matches('.btn-add-product')) {
      const id = parseInt(e.target.dataset.id);
      const product = products.find(p => p.id === id);
      if (!product) return;
      cart.push(product);
      updateCart();
    }

    if (e.target.matches('.btn-quick-view')) {
      e.preventDefault();
      alert('Product detail view coming soon. This is a prototype.');
    }
  });

  function updateCart() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const subtotalEl = document.getElementById('cartSubtotal');
    const checkoutBtnEl = document.getElementById('checkoutBtn');
    const emptyEl = itemsEl.querySelector('.cart-empty');

    countEl.textContent = cart.length;
    const subtotal = cart.reduce((sum, p) => sum + p.price, 0);
    subtotalEl.textContent = FORMAT_CES(subtotal);
    checkoutBtnEl.disabled = cart.length === 0;

    if (emptyEl) emptyEl.remove();
    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="cart-empty">
          <p>Your bag is empty</p>
          <a href="#collections" class="btn btn-primary" id="continueShopping">Continue Shopping</a>
        </div>
      `;
      return;
    }

    itemsEl.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">${FORMAT_CES(item.price)}</p>
          <button class="cart-item-remove" data-index="${index}" aria-label="Remove ${item.name}">&times;</button>
        </div>
      </div>
    `).join('');

    itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        cart.splice(parseInt(btn.dataset.index), 1);
        updateCart();
      });
    });
  }

  // Cart open/close
  cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    cartBtn.setAttribute('aria-expanded', 'true');
  });

  cartClose.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    cartBtn.setAttribute('aria-expanded', 'false');
  });

  cartOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    cartBtn.setAttribute('aria-expanded', 'false');
  });

  checkoutBtn.addEventListener('click', () => {
    alert('This is a prototype. Checkout functionality is not implemented.');
  });

  // Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    newsletterForm.style.display = 'none';
    newsletterSuccess.hidden = false;
  });

  // Filter buttons on all-products page
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const cards = document.querySelectorAll('.product-card');
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});