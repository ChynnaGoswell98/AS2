/*BIT703_ChynnaJadeGoswell_5096608_Assignment2*/

/* shared.js - global reusable data & helpers */

// ---------------- PRODUCTS -----------------
window.products = [
    { name: "Tactical Backpack", price: 149.99, image: "tactical-backpack.jpg", category: "Backpacks & Bags", description: "Durable tactical backpack...", rating: 4 },
    { name: "Car Tent", price: 199.99, image: "car-tent.jpg", category: "Shelter & Sleeping", description: "Quick-setup car tent...", rating: 5 },
    { name: "Cutlery Roll", price: 99.99, image: "Cuttlery-Roll-Closed-side-tight.jpg", category: "Cooking & Eating Gear", description: "Compact cutlery roll...", rating: 3 },
    { name: "Sleeping Bag", price: 129.99, image: "sleeping-bag.jpg", category: "Shelter & Sleeping", description: "Lightweight, insulated sleeping bag...", rating: 4 },
    { name: "Hiking Boots", price: 179.99, image: "hiking-boots.jpg", category: "Footwear & Clothing", description: "Sturdy hiking boots...", rating: 5 }
];

// ---------------- CATEGORIES -----------------
window.categories = [
    { name: "Backpacks & Bags", image: "backpack-category.png" },
    { name: "Shelter & Sleeping", image: "shelter-category.png" },
    { name: "Cooking & Eating Gear", image: "cooking-category.png" },
    { name: "Footwear & Clothing", image: "footwear-category.png" }
];

// ---------------- STAR RATING -----------------
window.renderStars = function(rating) {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
};

// ---------------- CART HELPERS -----------------
window.getCart = function () {
    return JSON.parse(localStorage.getItem("cart")) || [];
};

window.saveCart = function (cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
};

window.calculateSubtotal = function(cart) {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

window.calculateTaxes = function(subtotal) {
    return subtotal * 0.021;
};

window.calculateShipping = function(subtotal, selectedMethod) {
    // Free shipping automatically applies for subtotal >= 600
    if (subtotal >= 600) return 0;
    return selectedMethod === "nextDay" ? 20 : 0;
};

window.updateShippingOptions = function(subtotal) {
    const freeShippingRadio = document.getElementById("freeShipping");
    if (freeShippingRadio) {
        if (subtotal >= 600) {
            freeShippingRadio.disabled = false;
            freeShippingRadio.checked = true;
        } else {
            freeShippingRadio.disabled = true;
            if (freeShippingRadio.checked) {
                const nextOption = Array.from(document.querySelectorAll('input[name="shippingMethod"]'))
                                        .find(input => !input.disabled);
                if (nextOption) nextOption.checked = true;
            }
        }
    }
};

window.renderCartTotals = function(subtotal, selectedMethod) {
    const taxes = window.calculateTaxes(subtotal);
    const shippingCost = window.calculateShipping(subtotal, selectedMethod);
    document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("taxes").textContent = `$${taxes.toFixed(2)}`;
    document.getElementById("shipping").textContent = shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`;
    document.getElementById("total").textContent = `$${(subtotal + taxes + shippingCost).toFixed(2)}`;
};

// ---------------- PRODUCT TILE TEMPLATE -----------------
window.renderProductTile = function(product) {
    return `
        <div class="tile">
            <a href="product_detail.html?product=${encodeURIComponent(product.name)}" class="product-link">
                <img src="${product.image}" alt="${product.name}">
                <p class="product-name">${product.name}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-rating">${window.renderStars(product.rating)}</div>
            </a>
        </div>
    `;
};

// ---------------- CATEGORY TILE TEMPLATE -----------------
window.renderCategoryTile = function(category) {
    return `
        <div class="tile">
            <a href="shop.html?category=${encodeURIComponent(category.name)}" class="category-link">
                <img src="${category.image}" alt="${category.name}">
                <p class="product-name">${category.name}</p>
            </a>
        </div>
    `;
};

// ---------------- RENDER PRODUCT LIST -----------------
window.renderProductList = function(containerId, productArray) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    productArray.forEach(product => {
        container.innerHTML += window.renderProductTile(product);
    });
};

// ---------------- RENDER CATEGORY LIST -----------------
window.renderCategoryList = function(containerId, categoryArray) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    categoryArray.forEach(category => {
        container.innerHTML += window.renderCategoryTile(category);
    });
};
