
/* =================================
   KLIPPER KING - ADMIN DASHBOARD
================================= */

// LOAD CUSTOMER BOOKINGS
function getBookings() {
    try {
        const savedBookings = JSON.parse(
            localStorage.getItem("kk-bookings") || "[]"
        );

        return Array.isArray(savedBookings) ? savedBookings : [];
    } catch (error) {
        return [];
    }
}

// UPDATE DASHBOARD STATISTICS
function updateDashboardStats(bookings) {
    const total = bookings.length;

    const pending = bookings.filter(function(booking) {
        return booking.status === "Pending";
    }).length;

    const completed = bookings.filter(function(booking) {
        return booking.status === "Completed";
    }).length;

    document.getElementById("total-bookings").textContent = total;

    document.getElementById("pending-bookings").textContent = pending;

    document.getElementById("completed-bookings").textContent = completed;
}


// DISPLAY AND FILTER CUSTOMER BOOKINGS
function displayBookings(bookings) {
    const container = document.getElementById(
        "admin-bookings-container"
    );

    if (!container) return;

    const searchInput = document.getElementById("booking-search");
    const filterSelect = document.getElementById("booking-filter");

    const searchTerm = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedStatus = filterSelect
        ? filterSelect.value
        : "All";

    const filteredBookings = bookings.filter(function(booking) {
        const customerName = String(booking.name || "").toLowerCase();
        const customerPhone = String(booking.phone || "");

        const matchesSearch =
            customerName.includes(searchTerm) ||
            customerPhone.includes(searchTerm);

        const matchesStatus =
            selectedStatus === "All" ||
            booking.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    container.innerHTML = "";

    if (filteredBookings.length === 0) {
        container.textContent = "No matching bookings found.";
        return;
    }

    filteredBookings.slice().reverse().forEach(function(booking) {
        const card = document.createElement("div");
        card.className = "admin-order-card";

        const heading = document.createElement("h3");
        heading.textContent = "BOOKING #" + booking.id;

        const customer = document.createElement("p");
        customer.textContent = "Customer: " + booking.name;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + booking.phone;

        const service = document.createElement("p");
        service.textContent = "Service: " + booking.service;

        const date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + booking.time;

        const status = document.createElement("p");
        status.textContent = "Status: " + booking.status;
        status.className = "booking-status " +
            String(booking.status || "pending").toLowerCase();

        const actions = document.createElement("div");
        actions.className = "order-actions";

        const approveButton = document.createElement("button");
        approveButton.textContent = "APPROVE";
        approveButton.onclick = function() {
            updateBookingStatus(booking.id, "Approved");
        };

        const rejectButton = document.createElement("button");
        rejectButton.textContent = "REJECT";
        rejectButton.onclick = function() {
            updateBookingStatus(booking.id, "Rejected");
        };

        const completeButton = document.createElement("button");
        completeButton.textContent = "COMPLETE";
        completeButton.onclick = function() {
            updateBookingStatus(booking.id, "Completed");
        };

        actions.append(
            approveButton,
            rejectButton,
            completeButton
        );

        card.append(
            heading,
            customer,
            phone,
            service,
            date,
            time,
            status,
            actions
        );

        container.appendChild(card);
    });
}

// UPDATE BOOKING STATUS
function updateBookingStatus(bookingId, newStatus) {
    const bookings = getBookings();

    const updatedBookings = bookings.map(function(booking) {
        if (booking.id === bookingId) {
            booking.status = newStatus;
        }

        return booking;
    });

    localStorage.setItem(
        "kk-bookings",
        JSON.stringify(updatedBookings)
    );

    updateDashboardStats(updatedBookings);
    displayBookings(updatedBookings);

    alert("Booking updated to: " + newStatus);
}

// START BOOKING DASHBOARD
function loadBookingDashboard() {
    const bookings = getBookings();

    updateDashboardStats(bookings);
    displayBookings(bookings);
}

loadBookingDashboard();

// ACTIVATE BOOKING SEARCH AND FILTERS

const bookingSearch = document.getElementById("booking-search");
const bookingFilter = document.getElementById("booking-filter");

if (bookingSearch) {
    bookingSearch.addEventListener("input", loadBookingDashboard);
}

if (bookingFilter) {
    bookingFilter.addEventListener("change", loadBookingDashboard);
}

console.log("KLIPPER KING ADMIN: Booking dashboard connected.");


/* =================================
   KLIPPER KING - EMPLOYEE SYSTEM
================================= */

// LOAD SAVED EMPLOYEES
function getEmployees() {
    try {
        const savedEmployees = JSON.parse(
            localStorage.getItem("kk-employees") || "[]"
        );

        return Array.isArray(savedEmployees) ? savedEmployees : [];
    } catch (error) {
        return [];
    }
}

// DISPLAY EMPLOYEES
function displayEmployees() {
    const container = document.getElementById("employees-container");

    if (!container) return;

    const employees = getEmployees();

    container.innerHTML = "";

    if (employees.length === 0) {
        container.textContent = "No employees added yet.";
        return;
    }

    employees.forEach(function(employee) {
        const card = document.createElement("div");
        card.className = "employee-card";

        const name = document.createElement("h3");
        name.textContent = employee.name;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + employee.phone;

        const role = document.createElement("p");
        role.textContent = "Position: " + employee.role;

        const removeButton = document.createElement("button");
        removeButton.textContent = "REMOVE EMPLOYEE";

        removeButton.addEventListener("click", function() {
            removeEmployee(employee.id);
        });

        card.append(name, phone, role, removeButton);
        container.appendChild(card);
    });
}

// ADD EMPLOYEE
const employeeForm = document.getElementById("employee-form");

if (employeeForm) {
    employeeForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("employee-name").value.trim();
        const phone = document.getElementById("employee-phone").value.trim();
        const role = document.getElementById("employee-role").value;

        if (!name || !phone || !role) {
            alert("Please complete all employee details.");
            return;
        }

        const employees = getEmployees();

        const employee = {
            id: Date.now(),
            name: name,
            phone: phone,
            role: role
        };

        employees.push(employee);

        localStorage.setItem(
            "kk-employees",
            JSON.stringify(employees)
        );

        employeeForm.reset();

        displayEmployees();

        alert("Employee added successfully!");
    });
}

// REMOVE EMPLOYEE
function removeEmployee(employeeId) {
    const confirmed = confirm(
        "Are you sure you want to remove this employee?"
    );

    if (!confirmed) return;

    const employees = getEmployees().filter(function(employee) {
        return employee.id !== employeeId;
    });

    localStorage.setItem(
        "kk-employees",
        JSON.stringify(employees)
    );

    displayEmployees();

    alert("Employee removed successfully.");
}

// LOAD EMPLOYEES
displayEmployees();


// REFRESH IF BOOKINGS CHANGE IN ANOTHER TAB
window.addEventListener("storage", function(event) {
    if (event.key === "kk-bookings") {
        loadBookingDashboard();
    }

    if (event.key === "kk-employees") {
        displayEmployees();
    }
});
