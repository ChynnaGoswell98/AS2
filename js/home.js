/*BIT703_ChynnaJadeGoswell_5096608_Assignment2*/

// ------------------Home Page ---------------------

// Now using global variables from shared.js
const products = window.products;
window.renderProductList("productTiles", window.products);


const featuredProductsWrapper = document.getElementById("featuredProductsCarouselWrapper");

if (featuredProductsWrapper && products) {

    const carousel = document.createElement("div");
    carousel.id = "featuredProductsCarousel";
    carousel.className = "carousel slide";
    carousel.setAttribute("data-bs-ride", "carousel");

    const inner = document.createElement("div");
    inner.className = "carousel-inner";

    const productsPerSlide = 2;

    for (let i = 0; i < products.length; i += productsPerSlide) {

        const slide = document.createElement("div");
        slide.className = "carousel-item" + (i === 0 ? " active" : "");

        const slideContent = document.createElement("div");
        slideContent.className = "d-flex justify-content-center gap-4 flex-wrap";

        for (let j = i; j < i + productsPerSlide && j < products.length; j++) {
            const p = products[j];

            const card = document.createElement("a");
            card.href = `product_detail.html?product=${encodeURIComponent(p.name)}`;
            card.className = "product-card text-center text-decoration-none text-dark";

            card.innerHTML = `
                <img src="${p.image}" class="d-block" alt="${p.name}" style="max-width:200px; object-fit:cover;">
                <p class="product-name">${p.name}</p>
                <p class="product-price">$${p.price.toFixed(2)}</p>
                <div class="product-rating">${renderStars(p.rating)}</div>
            `;

            slideContent.appendChild(card);
        }

        slide.appendChild(slideContent);
        inner.appendChild(slide);
    }

    carousel.appendChild(inner);

    ["prev", "next"].forEach(direction => {
        const btn = document.createElement("button");
        btn.className = `carousel-control-${direction}`;
        btn.type = "button";
        btn.setAttribute("data-bs-target", "#featuredProductsCarousel");
        btn.setAttribute("data-bs-slide", direction);

        btn.innerHTML = `
            <span class="carousel-control-${direction}-icon" aria-hidden="true"></span>
            <span class="visually-hidden">${direction === "prev" ? "Previous" : "Next"}</span>
        `;

        carousel.appendChild(btn);
    });

    featuredProductsWrapper.appendChild(carousel);
}

// Fancy Floating Anchor - Scroll to Top Button
/* Scroll to Top Button */
document.addEventListener("DOMContentLoaded", () => {
    // Create the button
    const scrollBtn = document.createElement("button");
    scrollBtn.textContent = "Scroll to Top";
    scrollBtn.id = "scrollToTopBtn";
    document.body.appendChild(scrollBtn);

    // Style the button
    Object.assign(scrollBtn.style, {
        position: "fixed",
        bottom: "40px",
        right: "40px",
        padding: "12px 18px",
        borderRadius: "8px",
        border: "none",
        backgroundColor: "#2c463a",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
        display: "none", // hidden by default
        zIndex: 1000,
        transition: "all 0.3s",
    });

    // Hover effect
    scrollBtn.addEventListener("mouseover", () => scrollBtn.style.backgroundColor = "#3cbf7e");
    scrollBtn.addEventListener("mouseout", () => scrollBtn.style.backgroundColor = "#2c463a");

    // Show button when scrolled down
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) { // adjust threshold if needed
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    });

    // Scroll to top on click
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
