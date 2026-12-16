
/* =================================

   KLIPPER KING - MAIN JAVASCRIPT
   RULE YOUR LOOK.
================================= */

// =================================
// 1. SERVICES
// =================================

const services = [
    {
        name: "Classic Haircut",
        price: 500,
        description: "A clean and classic finish."
    },
    {
        name: "Skin Fade",
        price: 700,
        description: "A sharp, modern fade."
    },
    {
        name: "Beard Trim",
        price: 300,
        description: "Professional beard shaping."
    },
    {
        name: "Haircut & Beard",
        price: 900,
        description: "The complete grooming experience."
    }
];

// =================================
// 2. DISPLAY SERVICES
// =================================

const servicesContainer = document.getElementById(
    "services-container"
);

if (servicesContainer) {
    servicesContainer.innerHTML = "";

    services.forEach(function(service) {

        const card = document.createElement("div");

        card.className = "service-card";

        card.innerHTML = `
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <h4>KSh ${service.price.toLocaleString()}</h4>
        `;

        servicesContainer.appendChild(card);
    });
}

// =================================

/* =================================
   3. PRODUCTS
================================= */

const products = [
    {
        id: 1,
        name: "King's Hair Pomade",
        price: 850,
        stock: 10
    },
    {
        id: 2,
        name: "Beard Oil",
        price: 650,
        stock: 8
    },
    {
        id: 3,
        name: "Premium Hair Brush",
        price: 400,
        stock: 15
    }
];
// LOAD INVENTORY FROM OWNER DASHBOARD
function loadShopInventory() {
    const savedInventory = JSON.parse(
        localStorage.getItem("kk-inventory") || "null"
    );

    if (Array.isArray(savedInventory)) {
        products.forEach(product => {
            const matchingProduct = savedInventory.find(
                item => item.id === product.id
            );

            if (matchingProduct) {
                product.stock = Number(matchingProduct.stock);
            }
        });
    }
}

loadShopInventory();

// =================================


// =================================

// 4. SHOPPING CART
let cart = [];


function openCart() {
    document.getElementById("cart-panel").classList.add("open");
    document.getElementById("cart-overlay").classList.add("active");
    document.body.classList.add("cart-open");

    document.getElementById("checkout-section").classList.remove("active");
    document.querySelector(".cart-footer").style.display = "block";
}

function closeCart() {
    document.getElementById("cart-panel").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("active");
    document.body.classList.remove("cart-open");
}


function addToCart(productId) {
    const product = products.find(function(item) {
        return Number(item.id) === Number(productId);
    });

    if (!product) return;

    if (product.stock <= 0) {
        alert("Sorry! This product is out of stock.");
        return;
    }

    const existingItem = cart.find(function(item) {
        return Number(item.id) === Number(productId);
    });

    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            alert("Sorry, maximum available stock reached.");
            return;
        }

        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
    openCart();
}

function changeQuantity(productId, change) {
    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (!item) return;

    const newQuantity = item.quantity + change;

    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    if (newQuantity > item.stock) {
        alert("Sorry, maximum available stock reached.");
        return;
    }

    item.quantity = newQuantity;
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartCount || !cartTotal) return;

    const totalQuantity = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    const totalPrice = cart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = "KSh " + totalPrice.toLocaleString();

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(function(item) {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>KSh ${item.price.toLocaleString()}</p>
            </div>

            <div class="cart-item-controls">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})">REMOVE</button>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });
}

// Display the initial empty cart
renderCart();

// OPEN CHECKOUT
document.getElementById("checkout-button").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Add some products first.");
        return;
    }

    document.getElementById("checkout-section").classList.add("active");
    document.querySelector(".cart-footer").style.display = "none";
});

// BACK TO CART
document.getElementById("back-to-cart").addEventListener("click", function() {
    document.getElementById("checkout-section").classList.remove("active");
    document.querySelector(".cart-footer").style.display = "block";
});


// =================================
// 5. DISPLAY PRODUCTS
// =================================

const productsContainer = document.getElementById(
    "products-container"
);

if (productsContainer) {

    productsContainer.innerHTML = "";

    products.forEach(function(product) {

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
        
    

        productsContainer.appendChild(card);
    });
}

// =================================
// 6. BOOKING SERVICE DROPDOWN
// =================================

const serviceSelect = document.getElementById(
    "selected-service"
);

if (serviceSelect) {

    services.forEach(function(service) {

        const option = document.createElement("option");

        option.value = service.name;

        option.textContent =
            service.name + " - KSh " +
            service.price.toLocaleString();

        serviceSelect.appendChild(option);
    });
}

// =================================
// 7. BOOKING DATE VALIDATION
// =================================

const bookingDate = document.getElementById(
    "booking-date"
);

if (bookingDate) {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    bookingDate.min = `${year}-${month}-${day}`;
}

// =================================
// 8. BOOKING SYSTEM
// =================================

const bookingForm = document.getElementById(
    "booking-form"
);

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const customer = document.getElementById(
            "customer-name"
        ).value.trim();

        const phone = document.getElementById(
            "customer-phone"
        ).value.trim();

        const service = serviceSelect.value;

        const date = bookingDate.value;

        const time = document.getElementById(
            "booking-time"
        ).value;

        if (!customer || !phone || !service || !date || !time) {
            alert("Please complete all booking fields.");
            return;
        }

        const selectedService = services.find(function(item) {
            return item.name === service;
        });

        if (!selectedService) {
            alert("Please select a valid service.");
            return;
        }

        const booking = {
            id: Date.now(),
            customer: customer,
            phone: phone,
            service: service,
            price: selectedService.price,
            date: date,
            time: time,
            status: "Pending"
        };

        let bookings = [];

        try {
            bookings = JSON.parse(
                localStorage.getItem("kk-bookings") || "[]"
            );

            if (!Array.isArray(bookings)) {
                bookings = [];
            }

        } catch (error) {
            bookings = [];
        }

        bookings.push(booking);

        localStorage.setItem(
            "kk-bookings",
            JSON.stringify(bookings)
        );

        alert(
            "YOUR BOOKING REQUEST HAS BEEN RECEIVED!\n\n" +
            "Service: " + service +
            "\nPrice: KSh " + selectedService.price +
            "\nDate: " + date +
            "\nTime: " + time +
            "\nStatus: Pending"
        );

        bookingForm.reset();

    });
}

// =================================
// 9. CONNECTION CONFIRMATION
// =================================

console.log(
    "KLIPPER KING: All systems connected. Rule Your Look!"
);

/* =================================
   KLIPPER KING - ORDER SYSTEM
================================= */

const checkoutForm = document.getElementById("checkout-form");
const orderMethod = document.getElementById("order-method");
const deliveryAddress = document.getElementById("delivery-address");
const deliveryAddressSection = document.getElementById("delivery-address-section");

// Show delivery address only when delivery is selected
orderMethod.addEventListener("change", function() {
    if (orderMethod.value === "Delivery") {
        deliveryAddressSection.style.display = "block";
        deliveryAddress.required = true;
    } else {
        deliveryAddressSection.style.display = "none";
        deliveryAddress.required = false;
        deliveryAddress.value = "";
    }
});

// Submit customer order
addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const customerName = document.getElementById("order-name").value.trim();
    const customerPhone = document.getElementById("order-phone").value.trim();
    const method = orderMethod.value;
    const address = deliveryAddress.value.trim();

    if (!customerName || !customerPhone || !method) {
        alert("Please complete all required fields.");
        return;
    }

    if (method === "Delivery" && !address) {
        alert("Please enter your delivery location.");
        return;
    }

    const orderItems = cart.map(function(item) {
        return {
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        };
    });

    const orderTotal = cart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);

    const order = {
        orderNumber: "KK-" + Date.now(),
        customerName: customerName,
        customerPhone: customerPhone,
        orderMethod: method,
        deliveryAddress: method === "Delivery" ? address : "Shop collection",
        items: orderItems,
        total: orderTotal,
        status: "Pending",
        date: new Date().toISOString()
    };

    let orders = [];

    try {
        orders = JSON.parse(localStorage.getItem("kk-orders") || "[]");
        if (!Array.isArray(orders)) orders = [];
    } catch (error) {
        orders = [];
    }

    orders.push(order);
    localStorage.setItem("kk-orders", JSON.stringify(orders));
    // REDUCE INVENTORY AFTER ORDER
let inventory = JSON.parse(
    localStorage.getItem("kk-inventory") || "[]"
);

orderItems.forEach(item => {
    const product = inventory.find(
        product => Number(product.id) === Number(item.id)
    );

    if (product) {
        product.stock = Math.max(
            0,
            Number(product.stock) - Number(item.quantity)
        );
    }
});

localStorage.setItem("kk-inventory", JSON.stringify(inventory));

loadShopInventory();

    alert(
        "ORDER RECEIVED!\n\n" +
        "Order: " + order.orderNumber +
        "\nCustomer: " + customerName +
        "\nTotal: KSh " + orderTotal.toLocaleString() +
        "\nMethod: " + method +
        "\nStatus: Pending\n\n" +
        "This is a prototype order. No payment has been processed."
    );

    cart = [];
    renderCart();
    checkoutForm.reset();

    deliveryAddressSection.style.display = "none";
    deliveryAddress.required = false;

    document.getElementById("checkout-section").classList.remove("active");
    document.querySelector(".cart-footer").style.display = "block";

    closeCart();
});
// LIVE INVENTORY UPDATES
window.addEventListener("storage", function(event) {
    if (event.key === "kk-inventory") {
        loadShopInventory();
        displayProducts();
    }
});

