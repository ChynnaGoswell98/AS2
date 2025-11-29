/*BIT703_ChynnaJadeGoswell_5096608_Assignment2*/

// ------------------ Product Detail Page ---------------------

// Use global values from shared.js 
const products = window.products;
const renderStars = window.renderStars;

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

// Render all products
const container = document.getElementById("productTiles");
if (container && products) {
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

// Get product name from URL
const productName = new URLSearchParams(window.location.search).get("product");
const productDetailContainer = document.getElementById("productDetailContainer");
const similarProductsContainer = document.getElementById("similarProductsContainer");

let product = null;

// Render product detail
if (productName && productDetailContainer) {
    product = products.find(p => p.name === productName);

    if (product) {
        productDetailContainer.innerHTML = `
            <div class="product-detail-flex" style="display:flex; flex-wrap:wrap; gap:20px; align-items:flex-start;">
                <div class="product-detail-image" style="flex:1; min-width:250px;">
                    <img src="${product.image}" alt="${product.name}" style="width:100%; max-width:400px;">
                </div>
                <div class="product-detail-info" style="flex:1; display:flex; flex-direction:column; gap:10px; text-align:center;">
                    <h1>${product.name}</h1>
                    <div class="product-rating">${renderStars(product.rating)} <span>${product.rating} / 5</span></div>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <p class="product-description">${product.description}</p>
                    <ul class="product-features" style="list-style:disc; padding-left:0; margin:0 auto; text-align:left; max-width:300px;">
                        <li>High-quality, durable materials</li>
                        <li>Lightweight and easy to carry</li>
                        <li>Perfect for camping and hiking trips</li>
                        <li>Ergonomic design for maximum comfort</li>
                    </ul>
                    <button id="addToCartBtn" class="button">Add To Cart</button>
                </div>
            </div>
        `;

        // Render similar products
        if (similarProductsContainer) {
            similarProductsContainer.innerHTML = '';
            const similarProducts = products.filter(p => p.category === product.category && p.name !== product.name);

            if (similarProducts.length > 0) {
                similarProducts.forEach(p => {
                    const tile = document.createElement("div");
                    tile.className = "tile";
                    tile.innerHTML = `
                        <a href="product_detail.html?product=${encodeURIComponent(p.name)}" class="product-link">
                            <img src="${p.image}" alt="${p.name}">
                            <p class="product-name">${p.name}</p>
                            <p class="product-price">$${p.price.toFixed(2)}</p>
                            <div class="product-rating">${renderStars(p.rating)}</div>
                        </a>
                    `;
                    similarProductsContainer.appendChild(tile);
                });
            } else {
                similarProductsContainer.innerHTML = `<p style="text-align:center;">Currently no similar products.</p>`;
            }
        }
    } else {
        productDetailContainer.innerHTML = `<p>Product not found.</p>`;
    }
}

// Reviews Section
const reviewsContainer = document.querySelector('.reviews-row');
if (reviewsContainer) {
    const reviews = [
        { author: "Jane Smith", date: "Nov 12, 2025", rating: 5, text: "Absolutely love this gear! High-quality and perfect for my weekend hikes.", avatar: "user.png" },
        { author: "Mark Thompson", date: "Oct 28, 2025", rating: 4, text: "Good product but the straps could be more comfortable. Overall happy.", avatar: "user.png" },
        { author: "Emily Clark", date: "Sep 15, 2025", rating: 5, text: "Exceeded expectations. Durable and stylish.", avatar: "user.png" },
        { author: "Lucas Nguyen", date: "Aug 22, 2025", rating: 3, text: "Average quality, okay for short hikes.", avatar: "user.png" }
    ];

    reviewsContainer.querySelectorAll('.review').forEach(r => r.remove());

    reviews.forEach(r => {
        const div = document.createElement("div");
        div.className = "review";
        div.innerHTML = `
            <div class="review-avatar">
                <img src="${r.avatar}" alt="${r.author}">
            </div>
            <div class="review-content">
                <p class="review-author">${r.author} <span class="review-date">${r.date}</span></p>
                <div class="review-rating">${renderStars(r.rating)}</div>
                <p class="review-text">${r.text}</p>
            </div>
        `;
        reviewsContainer.appendChild(div);
    });
}

// Add to Cart functionality
if (product) {
    const addToCartButton = document.getElementById("addToCartBtn");
    if (addToCartButton) {
        addToCartButton.addEventListener("click", () => {
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            const existingItem = cart.find(item => item.name === product.name);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));

            const cartAddToastEl = document.getElementById('cartAddToast');
            const cartAddToast = new bootstrap.Toast(cartAddToastEl, { delay: 3000 });
            cartAddToast.show();
        });
    }
}
