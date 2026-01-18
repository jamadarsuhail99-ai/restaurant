import { fetchMenuData } from "./dataService.js";
import { renderMenu } from "./renderMenu.js";

let menuItems = [];
let activeCategory = "all";

const menuContainer = document.getElementById("menuContainer");
const filterButtons = document.querySelectorAll(".filter-btn");
const mobileToggle = document.querySelector(".mobile-nav-toggle");
const navList = document.querySelector(".nav-list");
const searchInput = document.getElementById("searchInput");

document.addEventListener("DOMContentLoaded", init);

mobileToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
    const icon = mobileToggle.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
});

async function init() {
    menuItems = await fetchMenuData();
    if (menuItems.length) {
        renderMenu(menuItems, menuContainer);
        animateCards();
    }
}

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();

    const filteredItems = menuItems.filter(item => {
        const matchesCategory =
            activeCategory === "all" || item.category === activeCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    renderMenu(filteredItems, menuContainer);
    animateCards();
}

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        applyFilters();
    });
});

searchInput.addEventListener("input", applyFilters);

function animateCards() {
    const cards = document.querySelectorAll(".menu-card");
    cards.forEach((card, index) => {
        card.classList.remove("fade-in");
        setTimeout(() => {
            card.classList.add("fade-in");
        }, index * 100);
    });
}

document.querySelectorAll(".nav-link").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (!target) return;

        window.scrollTo({
            top: target.offsetTop - 80,
            behavior: "smooth"
        });

        navList.classList.remove("active");
    });
});