/* =========================================================
   EMBER RESTAURANT - MASTER SCRIPT (COMPLETE & FIXED)
   ========================================================= */

const menuData = [
    { "id": 1, "name": "BBQ Grilled Chicken", "price": 320, "category": "starter", "description": "Tender chicken marinated in spices and grilled to perfection.", "image": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=400&q=80" },
    { "id": 2, "name": "Chicken Breast and Rice", "price": 350, "category": "main", "description": "Juicy grilled chicken breast served with rice.", "image": "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=400&q=80" },
    { "id": 3, "name": "Grilled Chicken Rice", "price": 380, "category": "main", "description": "Healthy grilled chicken infused with flavorful rice.", "image": "images/grilled-chicken-rice.jpg.png" },
    { "id": 4, "name": "Herb Grilled Chicken", "price": 360, "category": "main", "description": "Herb-glazed grilled chicken with smoky flavors.", "image": "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=400&q=80" },
    { "id": 5, "name": "Meat Skewer", "price": 300, "category": "starter", "description": "Succulent meat kebabs grilled over an open flame.", "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80" },
    { "id": 6, "name": "Shish Kebab", "price": 340, "category": "starter", "description": "Meat marinated with Indian spices and grilled.", "image": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=400&q=80" },
    { "id": 7, "name": "Tandoori Chicken", "price": 390, "category": "main", "description": "Juicy grilled chicken with traditional Indian herbs.", "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80" },
    { "id": 8, "name": "Chocolate Eclair", "price": 250, "category": "dessert", "description": "Light and airy pastry filled with rich chocolate cream.", "image": "images/Chocolate Éclair.jpg" },
    { "id": 9, "name": "Tiramisu", "price": 300, "category": "dessert", "description": "Classic Italian dessert with mascarpone and cocoa.", "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=400&q=80" },
    { "id": 10, "name": "Lemon Tart", "price": 220, "category": "dessert", "description": "Buttery tart shell filled with zesty lemon curd.", "image": "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=400&q=80" },
    { "id": 11, "name": "Strudel", "price": 280, "category": "dessert", "description": "Traditional Austrian pastry with spiced apples.", "image": "images/Strudel.jpg" },
    { "id": 12, "name": "Macarons", "price": 200, "category": "dessert", "description": "Colorful French almond meringue cookies.", "image": "images/Macaron.jpg" },
    { "id": 13, "name": "Profiteroles", "price": 270, "category": "dessert", "description": "Choux pastry balls filled with cream.", "image": "images/Profiteroles.jpg" },
    { "id": 14, "name": "Panna Cotta", "price": 250, "category": "dessert", "description": "Smooth Italian cream dessert with berries.", "image": "images/Panna Cotta.jpg" }
];

// --- DEVELOPER INTRO MODAL LOGIC ---
const introModal = document.getElementById('introModal');
const closeIntro = document.getElementById('closeIntro');

// Show the modal after a tiny delay for a smoother feel
if (introModal) {
    setTimeout(() => {
        introModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    }, 500);
}

// Close the modal
if (closeIntro) {
    closeIntro.onclick = () => {
        introModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
        
        // Optional: Remove from DOM after transition to save memory
        setTimeout(() => {
            introModal.style.display = 'none';
        }, 600);
    };
}

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. DOM ELEMENTS ---
    const menuContainer = document.getElementById("menuContainer");
    const searchInput = document.getElementById("searchInput");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const modal = document.getElementById("reservationModal");
    const nav = document.querySelector(".navbar");
    
    // Track sections AND footer for ScrollSpy
    const sections = document.querySelectorAll("section[id], footer[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    // --- 2. MENU ENGINE ---
    function renderMenu(items) {
        if (!menuContainer) return;
        menuContainer.innerHTML = items.map((item, index) => `
            <div class="menu-card reveal" style="transition-delay: ${index * 0.05}s">
                <div class="card-img-container">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="menu-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="menu-price">₹${item.price}</div>
                </div>
            </div>
        `).join('');
        initScrollReveal();
    }
    renderMenu(menuData);

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelector(".filter-btn.active").classList.remove("active");
            btn.classList.add("active");
            const category = btn.dataset.category;
            const filtered = category === "all" ? menuData : menuData.filter(i => i.category === category);
            renderMenu(filtered);
        });
    });

    // Search logic
    if(searchInput) {
        searchInput.addEventListener("input", (e) => {
            const val = e.target.value.toLowerCase();
            const filtered = menuData.filter(item => 
                item.name.toLowerCase().includes(val) || 
                item.description.toLowerCase().includes(val)
            );
            renderMenu(filtered);
        });
    }

    // --- 3. RESERVATION MODAL ---
    document.querySelectorAll(".open-res-btn").forEach(btn => {
        btn.onclick = (e) => {
            e.preventDefault();
            modal.style.display = "flex";
            document.body.style.overflow = "hidden";
        };
    });

    const closeForm = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    };

    const closeBtn = document.querySelector(".close-modal");
    if(closeBtn) closeBtn.onclick = closeForm;
    window.onclick = (e) => { if (e.target === modal) closeForm(); };

    // --- 4. SCROLL REVEAL (OBSERVER) ---
    function initScrollReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add("active");
            });
        }, { threshold: 0.1 });
        document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    }

    // --- 5. SMOOTH SCROLL & SCROLLSPY ---
    
    // Smooth navigation click
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            if (targetId && targetId.startsWith("#")) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                const navHeight = nav.offsetHeight;

                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - navHeight + 5,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Global Scroll Event
    window.addEventListener("scroll", () => {
        const navHeight = nav.offsetHeight;
        let currentSectionId = "";

        // Header Background Change
        window.scrollY > 50 ? nav.classList.add("scrolled") : nav.classList.remove("scrolled");

        // Tracking current section for active underline
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - navHeight - 120;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active-link");
            if (link.getAttribute("href") === '#${currentSectionId}') {
                link.classList.add("active-link");
            }
        });
    });

    // Back to top button
    const backBtn = document.getElementById("backToTop");
    if(backBtn) {
        backBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    }
});