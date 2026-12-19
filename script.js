
/* =========================================
   KLIPPER KING - MAIN JAVASCRIPT
   RULE YOUR LOOK.
========================================= */

/* =========================================
   1. SHARED DATA + SAFE STORAGE
========================================= */


const services = [

    // HAIRCUTS
    { name: "Adult Haircut", price: 100, description: "Professional adult haircut." },
    { name: "Kids' Style", price: 100, description: "Fresh styles for kids." },
    { name: "Kids' Back-to-School", price: 50, description: "School-ready haircut." },

    // HAIR DYE
    { name: "Black Hair Dye (1 Sachet)", price: 150, description: "Black hair colouring." },
    { name: "Brown Hair Dye", price: 500, description: "Brown hair colouring." },
    { name: "Colour Hair Dye", price: 1000, description: "Professional colour application." },

    // DREADLOCKS
    { name: "Dreadlocks Wash", price: 100, description: "Dreadlock washing service." },
    { name: "Dreadlocks Conditioning", price: 300, description: "Deep conditioning treatment." },
    { name: "Dreadlocks Treatment", price: 300, description: "Dreadlock care treatment." },

    { name: "Dreadlocks Retouch - Wax", price: 700, description: "Wax retouch." },
    { name: "Dreadlocks Retouch - Interlocking", price: 1000, description: "Interlocking retouch." },
    { name: "Dreadlocks Retouch - Crochet", price: 1500, description: "Crochet retouch." },

    { name: "Dreadlocks Installation - Wax", price: 1500, description: "Wax installation." },
    { name: "Dreadlocks Installation - Interlocking", price: 2500, description: "Interlocking installation." },
    { name: "Dreadlocks Installation - Instant Crochet", price: 3500, description: "Instant crochet installation." },

];


const products = [
    { id: 1, name: "King's Hair Pomade", price: 850, stock: 10 },
    { id: 2, name: "Beard Oil", price: 650, stock: 8 },
    { id: 3, name: "Premium Hair Brush", price: 400, stock: 15 }
];

let cart = [];

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.error(`Could not read ${key}:`, error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Could not save ${key}:`, error);
        alert("Your browser could not save this information.");
        return false;
    }
}

/* =========================================
   2. SERVICES
========================================= */


function displayServices() {
    const container = document.getElementById("services-container");

    if (container) {
        container.innerHTML = "";

        services.forEach(service => {
            const card = document.createElement("div");
            card.className = "service-card";

            card.innerHTML = `
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <h4>KSh ${service.price.toLocaleString()}</h4>
            `;

            container.appendChild(card);
        });
    }

    // Populate the booking service dropdown
    const serviceDropdown = document.getElementById("selected-service");

    if (serviceDropdown) {
        serviceDropdown.innerHTML =
            '<option value="">Choose a service</option>';

        services.forEach(service => {
            const option = document.createElement("option");

            option.value = service.name;
            option.textContent =
                `${service.name} - KSh ${service.price.toLocaleString()}`;

            serviceDropdown.appendChild(option);
        });
    }
}


/* =========================================
   3. INVENTORY + SHOP PRODUCTS
========================================= */

function loadShopInventory() {
    const savedInventory = readStorage("kk-inventory", null);
    if (!Array.isArray(savedInventory)) return;

    products.forEach(product => {
        const matchingProduct = savedInventory.find(
            item => Number(item.id) === Number(product.id)
        );

        if (matchingProduct && Number.isFinite(Number(matchingProduct.stock))) {
            product.stock = Math.max(0, Number(matchingProduct.stock));
        }
    });
}

function displayProducts() {
    const container = document.getElementById("products-container");
    if (!container) return;

    container.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>KSh ${product.price.toLocaleString()}</p>
            ${
                product.stock > 0
                    ? `<p>${product.stock} available</p>`
                    : `<p class="out-of-stock">OUT OF STOCK</p>`
            }
            <button
                type="button"
                onclick="addToCart(${product.id})"
                ${product.stock <= 0 ? "disabled" : ""}
            >
                ${product.stock > 0 ? "ADD TO CART" : "UNAVAILABLE"}
            </button>
        `;

        container.appendChild(card);
    });
}

/* =========================================
   4. SHOPPING CART
========================================= */

function openCart() {
    const panel = document.getElementById("cart-panel");
    const overlay = document.getElementById("cart-overlay");
    const checkoutSection = document.getElementById("checkout-section");
    const footer = document.querySelector(".cart-footer");

    if (panel) panel.classList.add("open");
    if (overlay) overlay.classList.add("active");

    document.body.classList.add("cart-open");

    if (checkoutSection) checkoutSection.classList.remove("active");
    if (footer) footer.style.display = "block";
}

function closeCart() {
    const panel = document.getElementById("cart-panel");
    const overlay = document.getElementById("cart-overlay");

    if (panel) panel.classList.remove("open");
    if (overlay) overlay.classList.remove("active");

    document.body.classList.remove("cart-open");
}

function addToCart(productId) {
    const product = products.find(
        item => Number(item.id) === Number(productId)
    );

    if (!product) return;

    if (product.stock <= 0) {
        alert("Sorry! This product is out of stock.");
        return;
    }

    const existingItem = cart.find(
        item => Number(item.id) === Number(productId)
    );

    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            alert("Sorry, maximum available stock reached.");
            return;
        }

        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    renderCart();
    openCart();
}

function changeQuantity(productId, change) {
    const item = cart.find(
        product => Number(product.id) === Number(productId)
    );

    if (!item) return;

    const newQuantity = item.quantity + Number(change);

    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    const product = products.find(
        product => Number(product.id) === Number(productId)
    );

    if (product && newQuantity > product.stock) {
        alert("Sorry, maximum available stock reached.");
        return;
    }

    item.quantity = newQuantity;
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(
        item => Number(item.id) !== Number(productId)
    );

    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    if (cartCount) cartCount.textContent = totalQuantity;

    if (cartTotal) {
        cartTotal.textContent = `KSh ${totalPrice.toLocaleString()}`;
    }

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <p>KSh ${item.price.toLocaleString()}</p>
                <p>Quantity: ${item.quantity}</p>
            </div>

            <div class="cart-controls">
                <button type="button" onclick="changeQuantity(${item.id}, -1)">−</button>
                <button type="button" onclick="changeQuantity(${item.id}, 1)">+</button>
                <button type="button" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join("");
}

/* =========================================
   5. CHECKOUT NAVIGATION
========================================= */

function showCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const checkoutSection = document.getElementById("checkout-section");
    const footer = document.querySelector(".cart-footer");

    if (checkoutSection) checkoutSection.classList.add("active");
    if (footer) footer.style.display = "none";
}

function backToCart() {
    const checkoutSection = document.getElementById("checkout-section");
    const footer = document.querySelector(".cart-footer");

    if (checkoutSection) checkoutSection.classList.remove("active");
    if (footer) footer.style.display = "block";
}

/* =========================================
   6. BOOKING SYSTEM
========================================= */

function setupBooking() {
    const bookingForm = document.getElementById("booking-form");

    if (!bookingForm) return;

    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("customer-name")?.value.trim();
        const phone = document.getElementById("customer-phone")?.value.trim();
        const service = document.getElementById("selected-service")?.value;
        const date = document.getElementById("booking-date")?.value;
        const time = document.getElementById("booking-time")?.value;

        if (!name || !phone || !service || !date || !time) {
            alert("Please fill in all booking details.");
            return;
        }

        const bookings = readStorage("kk-bookings", []);

        if (!Array.isArray(bookings)) {
            alert("Could not load bookings. Please try again.");
            return;
        }

        const booking = {
            id: Date.now(),
            name,
            phone,
            service,
            date,
            time,
            status: "Pending"
        };

        bookings.push(booking);

        if (!writeStorage("kk-bookings", bookings)) return;

        alert("Your booking has been received! We will contact you shortly.");

        bookingForm.reset();
    });
}

/* =========================================
   7. DELIVERY / COLLECTION OPTIONS
========================================= */

function setupDeliveryOptions() {
    const orderMethod = document.getElementById("order-method");
    const deliverySection = document.getElementById("delivery-address-section");
    const deliveryAddress = document.getElementById("delivery-address");

    if (!orderMethod || !deliverySection) return;

    function updateDeliveryOption() {
        const isDelivery = orderMethod.value === "Delivery";

        deliverySection.style.display = isDelivery ? "block" : "none";

        if (deliveryAddress) {
            deliveryAddress.required = isDelivery;

            if (!isDelivery) {
                deliveryAddress.value = "";
            }
        }
    }

    orderMethod.addEventListener("change", updateDeliveryOption);
    updateDeliveryOption();
}

/* =========================================
   8. CHECKOUT FORM
========================================= */

function setupCheckout() {
    const checkoutForm = document.getElementById("checkout-form");

    if (!checkoutForm) return;

    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const name = document.getElementById("order-name")?.value.trim();
        const phone = document.getElementById("order-phone")?.value.trim();
        const method = document.getElementById("order-method")?.value;
        const address = document.getElementById("delivery-address")?.value.trim();

        if (!name || !phone || !method) {
            alert("Please complete all required details.");
            return;
        }

        if (method === "Delivery" && !address) {
            alert("Please enter your delivery address.");
            return;
        }

        const orders = readStorage("kk-orders", []);

        if (!Array.isArray(orders)) {
            alert("Could not load orders. Please try again.");
            return;
        }

        const order = {
            id: Date.now(),
            name,
            phone,
            method,
            address: method === "Delivery" ? address : "",
            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            total: cart.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            ),
            status: "Pending",
            date: new Date().toISOString()
        };

        orders.push(order);

        if (!writeStorage("kk-orders", orders)) return;

        const inventory = readStorage("kk-inventory", products);

        if (!Array.isArray(inventory)) {
            alert("Order saved, but inventory could not be updated.");
            return;
        }

        cart.forEach(cartItem => {
            const inventoryItem = inventory.find(
                item => Number(item.id) === Number(cartItem.id)
            );

            if (inventoryItem) {
                inventoryItem.stock = Math.max(
                    0,
                    Number(inventoryItem.stock) - cartItem.quantity
                );
            }
        });

        if (!writeStorage("kk-inventory", inventory)) {
            alert("Order saved, but inventory could not be updated.");
            return;
        }

        alert("Thank you! Your order has been received.");

        cart = [];
        renderCart();
        loadShopInventory();
        displayProducts();
        checkoutForm.reset();
        backToCart();
        closeCart();
    });
}

/* =========================================
   9. CART BUTTONS + EVENT LISTENERS
========================================= */

function setupCartButtons() {
    const cartButton = document.getElementById("cart-button");
    const closeButton = document.getElementById("close-cart");
    const overlay = document.getElementById("cart-overlay");
    const checkoutButton = document.getElementById("checkout-button");
    const backButton = document.getElementById("back-to-cart");

    if (cartButton) {
        cartButton.addEventListener("click", openCart);
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeCart);
    }

    if (overlay) {
        overlay.addEventListener("click", closeCart);
    }

    if (checkoutButton) {
        checkoutButton.addEventListener("click", showCheckout);
    }

    if (backButton) {
        backButton.addEventListener("click", backToCart);
    }
}

/* =========================================
   10. CROSS-TAB INVENTORY UPDATES
========================================= */

window.addEventListener("storage", function(event) {
    if (event.key === "kk-inventory") {
        loadShopInventory();
        displayProducts();
        renderCart();
    }
});

/* =========================================
   11. WEBSITE INITIALISATION
========================================= */

function initialiseKlipperKing() {
    displayServices();
    loadShopInventory();
    displayProducts();
    renderCart();

    setupBooking();
    setupDeliveryOptions();
    setupCheckout();
    setupCartButtons();

    console.log("Klipper King website is ready.");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseKlipperKing);
} else {
    initialiseKlipperKing();
}
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    '.section-heading, .service-card, .product-card, .trust-strip'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});