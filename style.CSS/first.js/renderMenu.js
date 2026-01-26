/**
 * Render menu items dynamically into the container with integrated cart logic
 * @param {Array} items - Array of menu items
 * @param {HTMLElement} container - HTML element to render into
 */
export function renderMenu(items, container) {
  if (!container) return;
  
  // 1. Clear previous content
  container.innerHTML = ""; 

  // 2. Generate and Inject HTML
  items.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "menu-card reveal";
    
    // Corrected Template Literal for staggered animation
    article.style.transitionDelay = '${index * 0.05}s';

    article.innerHTML = `
      <div class="menu-image-wrapper">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="menu-info">
        <div class="menu-header">
          <h3>${item.name}</h3>
          <span class="price">₹${item.price}</span>
        </div>
        <p class="menu-description">${item.description}</p>
        
        <div class="cart-action-wrapper" data-price="${item.price}" data-id="${item.id}">
          
          <button class="add-btn-main">
            <i class="fas fa-plus"></i> Add to Order
          </button>
          
          <div class="qty-selector-overlay">
            <button class="qty-btn minus" aria-label="Decrease quantity">
                <i class="fas fa-minus"></i>
            </button>
            <span class="qty-number">0</span>
            <button class="qty-btn plus" aria-label="Increase quantity">
                <i class="fas fa-plus"></i>
            </button>
            <div class="item-subtotal">Total: ₹0</div>
          </div>

        </div>
      </div>
    `;

    container.appendChild(article);
  });

  // 3. Initialize Interactions
  initCartInteractions();
}

/**
 * Handles the 180-degree spin animation and quantity calculations
 */
function initCartInteractions() {
  const wrappers = document.querySelectorAll('.cart-action-wrapper');

  wrappers.forEach(wrapper => {
    const mainBtn = wrapper.querySelector('.add-btn-main');
    const selector = wrapper.querySelector('.qty-selector-overlay');
    const qtyText = wrapper.querySelector('.qty-number');
    const totalText = wrapper.querySelector('.item-subtotal');
    const price = parseInt(wrapper.getAttribute('data-price'));
    
    let count = 0;

    // --- STEP 1: Main Button Click (The Spin) ---
    mainBtn.addEventListener('click', () => {
      // Trigger the CSS animation
      mainBtn.classList.add('spinning');
      
      // Wait for the spin to reach the halfway point (300ms) before swapping
      setTimeout(() => {
        mainBtn.style.visibility = 'hidden';
        selector.classList.add('active');
        updateQuantity(1); // Set initial quantity to 1
      }, 300);
    });

    // --- STEP 2: Logic for Plus/Minus ---
    const updateQuantity = (change) => {
      count += change;
      
      // Safety check: Don't go below 0
      if (count < 0) count = 0;

      // Update the UI
      qtyText.innerText = count;
      // Corrected Template Literal for price calculation
      totalText.innerText = 'Total: ₹${count * price}';

      // If quantity returns to 0, show the original button again
      if (count === 0) {
        selector.classList.remove('active');
        mainBtn.classList.remove('spinning');
        mainBtn.style.visibility = 'visible';
      }
    };

    // Attach listeners to internal buttons with stopPropagation to prevent card clicks
    const plusBtn = wrapper.querySelector('.plus');
    const minusBtn = wrapper.querySelector('.minus');

    plusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateQuantity(1);
    });

    minusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateQuantity(-1);
    });
  });
}