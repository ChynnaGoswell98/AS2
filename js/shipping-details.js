/*BIT703_ChynnaJadeGoswell_5096608_Assignment2*/

// ------------------ Shipping Details Pages ------------------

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

// ------------------ Initialize ------------------
document.addEventListener("DOMContentLoaded", () => {
    renderCart();

    // Pre-fill shipping form
    const shippingDetails = JSON.parse(localStorage.getItem("shippingDetails")) || {};
    ["firstName","lastName","address1","address2","country","city","zip","phone"].forEach(id => {
        if (shippingDetails[id]) document.getElementById(id).value = shippingDetails[id];
    });
    if (shippingDetails.shippingMethod) {
        document.querySelector(`input[name="shippingMethod"][value="${shippingDetails.shippingMethod}"]`).checked = true;
    }

    // Shipping method live update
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

    // Shipping form submission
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
