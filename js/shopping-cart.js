/*BIT703_ChynnaJadeGoswell_5096608_Assignment2*/



// ------------------ Shopping Cart Pages ------------------

const cart = window.getCart();
const subtotal = window.calculateSubtotal(cart);
const selectedMethod = document.querySelector('input[name="shippingMethod"]:checked')?.value || "nextDay";

window.updateShippingOptions(subtotal);
window.renderCartTotals(subtotal, selectedMethod);


// Featured Categories
const categories = [
    { name: "Backpacks & Bags", image: "backpack-category.png" },
    { name: "Shelter & Sleeping", image: "shelter-category.png" },
    { name: "Cooking & Eating Gear", image: "cooking-category.png" },
    { name: "Footwear & Clothing", image: "footwear-category.png" }
];

// Render category tiles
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

// Render all products (optional, if you have product listing on cart page)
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

// Render cart and totals
function renderCart() {
    const cartContainer = document.getElementById("cartItemsContainer");
    if (!cartContainer) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        document.getElementById("subtotal").textContent = "$0.00";
        document.getElementById("taxes").textContent = "$0.00";
        document.getElementById("total").textContent = "$0.00";
        document.getElementById("shipping").textContent = "FREE";
        return;
    }

    let subtotal = 0;
    cart.forEach((item, index) => {
        const cartItemDiv = document.createElement("div");
        cartItemDiv.className = "cart-item";
        cartItemDiv.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:15px 0; border-bottom:1px solid #ddd;";

        cartItemDiv.innerHTML = `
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

        cartContainer.appendChild(cartItemDiv);
        subtotal += item.price * item.quantity;
    });

    const taxes = subtotal * 0.021;

    // Handle free shipping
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

    let selectedMethod = document.querySelector('input[name="shippingMethod"]:checked')?.value || "nextDay";
    let shippingCost = selectedMethod === "nextDay" ? 20 : 0;

    document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("taxes").textContent = `$${taxes.toFixed(2)}`;
    document.getElementById("shipping").textContent = shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`;
    document.getElementById("total").textContent = `$${(subtotal + taxes + shippingCost).toFixed(2)}`;

    // Quantity change
    cartContainer.querySelectorAll(".cart-quantity-input").forEach((input, idx) => {
        input.addEventListener("change", () => {
            cart[idx].quantity = parseInt(input.value) || 1;
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });

    // Remove items
    cartContainer.querySelectorAll(".remove-btn").forEach((btn, idx) => {
        btn.addEventListener("click", () => {
            cart.splice(idx, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    renderCart();

    // Prefill shipping info
    const shippingDetails = JSON.parse(localStorage.getItem("shippingDetails")) || {};
    ["firstName","lastName","address1","address2","country","city","zip","phone"].forEach(id => {
        if (shippingDetails[id]) document.getElementById(id).value = shippingDetails[id];
    });
    if (shippingDetails.shippingMethod) {
        document.querySelector(`input[name="shippingMethod"][value="${shippingDetails.shippingMethod}"]`).checked = true;
    }

    // Shipping change live update
    document.querySelectorAll('input[name="shippingMethod"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const shippingData = JSON.parse(localStorage.getItem("shippingDetails")) || {};
            shippingData.shippingMethod = document.querySelector('input[name="shippingMethod"]:checked').value;
            localStorage.setItem("shippingDetails", JSON.stringify(shippingData));
            renderCart();
        });
    });

    // Cancel order
    const cancelButton = document.querySelector(".button-secondary");
    if (cancelButton) {
        cancelButton.addEventListener("click", () => {
            if (confirm("Are you sure you want to cancel this order?")) {
                localStorage.removeItem("cart");
                localStorage.removeItem("shippingDetails");
                window.location.href = "shop.html";
            }
        });
    }

    // Shipping form submit
    const shippingForm = document.getElementById("shippingForm");
    if (shippingForm) {
        shippingForm.addEventListener("submit", e => {
            e.preventDefault();
            if (!shippingForm.checkValidity()) {
                shippingForm.reportValidity();
                return;
            }

            const shippingData = {
                firstName: document.getElementById("firstName").value,
                lastName: document.getElementById("lastName").value,
                address1: document.getElementById("address1").value,
                address2: document.getElementById("address2").value,
                country: document.getElementById("country").value,
                city: document.getElementById("city").value,
                zip: document.getElementById("zip").value,
                phone: document.getElementById("phone").value,
                shippingMethod: document.querySelector('input[name="shippingMethod"]:checked').value
            };
            localStorage.setItem("shippingDetails", JSON.stringify(shippingData));
            renderCart();
            window.location.href = "payment_options.html";
        });
    }
});
