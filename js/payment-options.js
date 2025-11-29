/*BIT703_ChynnaJadeGoswell_5096608_Assignment2*/

// Use global values from shared.js 
function renderCart() {
    const cartContainer = document.getElementById("cartItemsContainer");
    if (!cartContainer) return;

    const cart = window.getCart();
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        window.renderCartTotals(0, "nextDay");
        return;
    }

    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div style="display:flex; gap:15px; align-items:center;">
                <img src="${item.image}" alt="${item.name}" width="80">
                <div>
                    <p class="product-name">${item.name}</p>
                    <p class="product-price">$${item.price.toFixed(2)}</p>
                </div>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <input type="number" min="1" value="${item.quantity}" class="cart-quantity-input"> pcs
                <button class="remove-btn button">Remove</button>
            </div>
        `;
        cartContainer.appendChild(div);
    });

    const subtotal = window.calculateSubtotal(cart);
    const selectedMethod = document.querySelector('input[name="shippingMethod"]:checked')?.value || "nextDay";

    window.updateShippingOptions(subtotal);
    window.renderCartTotals(subtotal, selectedMethod);

    // Quantity change
    cartContainer.querySelectorAll(".cart-quantity-input").forEach((input, idx) => {
        input.addEventListener("change", () => {
            cart[idx].quantity = parseInt(input.value) || 1;
            window.saveCart(cart);
            renderCart();
        });
    });

    // Remove items
    cartContainer.querySelectorAll(".remove-btn").forEach((btn, idx) => {
        btn.addEventListener("click", () => {
            cart.splice(idx, 1);
            window.saveCart(cart);
            renderCart();
        });
    });
}


// ------------------ Payment Options Page ------------------

document.addEventListener("DOMContentLoaded", () => {

    renderCategories();
    renderProducts();
    renderCartSummary();

    // Clear session storage only AFTER order is paid
    sessionStorage.removeItem('shippingDetails');
    sessionStorage.removeItem('cartProducts');
});

// --- Render category tiles ---
function renderCategories() {
    const categoryContainer = document.getElementById("categoryTiles");
    if (!categoryContainer) return;

    const categories = [
        { name: "Backpacks & Bags", image: "backpack-category.png" },
        { name: "Shelter & Sleeping", image: "shelter-category.png" },
        { name: "Cooking & Eating Gear", image: "cooking-category.png" },
        { name: "Footwear & Clothing", image: "footwear-category.png" }
    ];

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

// --- Render product tiles ---
function renderProducts() {
    const container = document.getElementById("productTiles");
    if (!container) return;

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

// --- Render cart summary on Payment page ---
function renderCartSummary() {
    const cartContainer = document.getElementById("cartItemsContainer");
    const subtotalEl = document.getElementById("subtotal");
    const shippingEl = document.getElementById("shipping");
    const taxesEl = document.getElementById("taxes");
    const totalEl = document.getElementById("total");

    if (!cartContainer || !subtotalEl || !shippingEl || !taxesEl || !totalEl) return;

    const cart = window.getCart(); // use shared.js helper
    const shippingDetails = JSON.parse(localStorage.getItem("shippingDetails")) || {};

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        window.renderCartTotals(0, "nextDay");
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        // Pull product image from shared.js products list
        const productData = window.products.find(p => p.name === item.name);
        const imgSrc = productData ? productData.image : "placeholder.png";

        const div = document.createElement("div");
        div.className = "summary-cart-item d-flex align-items-center gap-2 mb-2";
        div.innerHTML = `
            <img src="${imgSrc}" alt="${item.name}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;">
            <span>${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</span>
        `;
        cartContainer.appendChild(div);

        subtotal += item.price * item.quantity;
    });

    const selectedMethod = shippingDetails.shippingMethod || "nextDay";

    window.renderCartTotals(subtotal, selectedMethod);
}

