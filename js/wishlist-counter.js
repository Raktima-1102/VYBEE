
/* =========================================
   VYBEE - GLOBAL WISHLIST COUNTER
========================================= */

function updateGlobalWishlistCount() {
    let wishlist = [];

    try {
        wishlist = JSON.parse(
            localStorage.getItem("vybeeWishlist") || "[]"
        );
    } catch (error) {
        wishlist = [];
    }

    const wishlistLinks = document.querySelectorAll(
        'a[href="wishlist.html"], a[href="./wishlist.html"]'
    );

    wishlistLinks.forEach((link) => {
        let counter = link.querySelector(".wishlist-count");

        if (!counter) {
            counter = document.createElement("span");
            counter.className = "wishlist-count";
            link.appendChild(counter);
        }

        counter.textContent = wishlist.length;
        counter.style.display = wishlist.length > 0 ? "inline-flex" : "none";

        // Counter appearance
        counter.style.alignItems = "center";
        counter.style.justifyContent = "center";
        counter.style.minWidth = "20px";
        counter.style.height = "20px";
        counter.style.padding = "0 6px";
        counter.style.marginLeft = "6px";
        counter.style.borderRadius = "50px";
        counter.style.background = "#a855f7";
        counter.style.color = "#ffffff";
        counter.style.fontSize = "11px";
        counter.style.fontWeight = "700";
    });
}

// Update when the page loads
document.addEventListener("DOMContentLoaded", () => {
    updateGlobalWishlistCount();
});

// Update after wishlist buttons are clicked
document.addEventListener("click", () => {
    setTimeout(updateGlobalWishlistCount, 100);
});

// Update when returning to a page
window.addEventListener("pageshow", updateGlobalWishlistCount);

// Update if wishlist changes in another browser tab
window.addEventListener("storage", (event) => {
    if (event.key === "vybeeWishlist") {
        updateGlobalWishlistCount();
    }
});
