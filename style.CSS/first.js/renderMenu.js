export function renderMenu(items, container) {

    container.innerHTML = "";

    items.forEach(item => {

        const article = document.createElement("article");
        article.className = "menu-card";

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
                <button 
                    class="btn primary btn-sm w-100 order-btn add-to-order" 
                    data-id="${item.id}"
                    data-name="${item.name}"
                    data-price="${item.price}"
                >
                    <i class="fas fa-plus"></i> Add to Order
                </button>
            </div>
        `;

        container.appendChild(article);
    });
}