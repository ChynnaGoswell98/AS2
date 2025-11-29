/*BIT703_ChynnaJadeGoswell_5096608_Assignment2*/


// ------------------ Shop Page ---------------------

// Ensure DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Render categories and products using shared.js helpers
    window.renderCategoryList("categoryTiles", window.categories);
    window.renderProductList("productTiles", window.products);
});

// Featured Categories
const categories = [
    { name: "Backpacks & Bags", image: "backpack-category.png" },
    { name: "Shelter & Sleeping", image: "shelter-category.png" },
    { name: "Cooking & Eating Gear", image: "cooking-category.png" },
    { name: "Footwear & Clothing", image: "footwear-category.png" }
];

const categoryContainer = document.getElementById("categoryTiles");
if (categoryContainer) {
    categories.forEach(category => {
        const tile = document.createElement("div");
        tile.className = "tile";
        tile.innerHTML = `
            <a href="shop.html?category=${encodeURIComponent(category.name)}" class="category-link">
                <img src="${category.image}" alt="${category.name}">
                <p class="product-name">${category.name}</p>
            </a>
        `;
        categoryContainer.appendChild(tile);
    });
}

// Product Tiles
const container = document.getElementById("productTiles");
if (container) {
    products.forEach(product => {
        const tile = document.createElement("div");
        tile.className = "tile";

        tile.innerHTML = `
            <a href="product_detail.html?product=${encodeURIComponent(product.name)}" class="product-link">
                <img src="${product.image}" alt="${product.name}">
                <p class="product-name">${product.name}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-rating">${renderStars(product.rating)}</div>
            </a>
        `;
        container.appendChild(tile);
    });
}
