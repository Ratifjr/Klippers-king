
/* =========================================
   KLIPPER KING - MAIN JAVASCRIPT
   RULE YOUR LOOK.
========================================= */

/* =========================================
   1. SERVICES DATA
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
    { name: "Dreadlocks Installation - Instant Crochet", price: 3500, description: "Instant crochet installation." }

];


/* =========================================
   2. SAFE STORAGE
========================================= */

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
   3. DISPLAY SERVICES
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

    // Populate booking dropdown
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
   4. BOOKING SYSTEM
========================================= */

function setupBooking() {

// PREVENT PAST BOOKING DATES
const dateInput = document.getElementById("booking-date");

function getTodayDate() {
    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    );

    return localDate.toISOString().split("T")[0];
}

dateInput.min = getTodayDate();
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
        // CHECK THAT THE BOOKING DATE IS NOT IN THE PAST
if (date < getTodayDate()) {
    alert("Please select today or a future date.");
    return;
}
// PREVENT PAST TIMES TODAY
if (date === getTodayDate()) {
    const now = new Date();
    const selectedDateTime = new Date(`${date}T${time}`);

    if (selectedDateTime <= now) {
        alert("Please select a future time.");
        return;
    }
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
   5. SCROLL REVEAL ANIMATIONS
========================================= */

function setupScrollReveal() {

    const revealElements = document.querySelectorAll(
        ".section-heading, .service-card, .perfume-card, .trust-strip"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("active");
        });
        return;
    }

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}


/* =========================================
   6. WEBSITE INITIALISATION
========================================= */

function initialiseKlipperKing() {

    displayServices();

    setupBooking();

    setupScrollReveal();

    console.log("Klipper King website is ready.");
}

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initialiseKlipperKing);

} else {

    initialiseKlipperKing();

}
