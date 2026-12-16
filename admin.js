
/* =================================
   KLIPPER KING - ADMIN DASHBOARD
================================= */

// LOAD CUSTOMER ORDERS
function getOrders() {
    try {
        const savedOrders = JSON.parse(
            localStorage.getItem("kk-orders") || "[]"
        );

        return Array.isArray(savedOrders) ? savedOrders : [];
    } catch (error) {
        return [];
    }
}

// DISPLAY DASHBOARD STATISTICS
function updateDashboardStats(orders) {
    const totalOrders = orders.length;

    const pendingOrders = orders.filter(function(order) {
        return order.status === "Pending";
    }).length;

    const totalRevenue = orders.reduce(function(total, order) {
        return total + Number(order.total || 0);
    }, 0);

    document.getElementById("total-orders").textContent = totalOrders;

    document.getElementById("pending-orders").textContent = pendingOrders;

    document.getElementById("total-revenue").textContent =
        "KSh " + totalRevenue.toLocaleString();
}

// DISPLAY CUSTOMER ORDERS
function displayOrders(orders) {
    const container = document.getElementById("admin-orders-container");

    container.innerHTML = "";

    if (orders.length === 0) {
        container.textContent = "No orders available yet.";
        return;
    }

    orders.slice().reverse().forEach(function(order) {
        const card = document.createElement("div");
        card.className = "admin-order-card";

        const heading = document.createElement("h3");
        heading.textContent = order.orderNumber;

        const customer = document.createElement("p");
        customer.textContent = "Customer: " + order.customerName;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + order.customerPhone;

        const method = document.createElement("p");
        method.textContent = "Method: " + order.orderMethod;

        const total = document.createElement("p");
        total.textContent =
            "Total: KSh " + Number(order.total).toLocaleString();

        const status = document.createElement("p");
        status.textContent = "Status: " + order.status;

        const items = document.createElement("p");
        items.textContent = "Items: " + order.items.map(function(item) {
            return item.name + " x " + item.quantity;
        }).join(", ");

// ORDER ACTION BUTTONS
const actions = document.createElement("div");
actions.className = "order-actions";

const approveButton = document.createElement("button");
approveButton.textContent = "APPROVE";
approveButton.onclick = function() {
    updateOrderStatus(order.orderNumber, "Approved");
};

const rejectButton = document.createElement("button");
rejectButton.textContent = "REJECT";
rejectButton.onclick = function() {
    updateOrderStatus(order.orderNumber, "Rejected");
};

const completeButton = document.createElement("button");
completeButton.textContent = "COMPLETE";
completeButton.onclick = function() {
    updateOrderStatus(order.orderNumber, "Completed");
};

actions.append(approveButton, rejectButton, completeButton);

card.append(
    heading,
    customer,
    phone,
    method,
    total,
    status,
    items,
    actions
);

container.appendChild(card);

    });
}

// START DASHBOARD
const orders = getOrders();

updateDashboardStats(orders);
displayOrders(orders);

console.log("KLIPPER KING ADMIN: Dashboard connected.");

// UPDATE ORDER STATUS
function updateOrderStatus(orderNumber, newStatus) {
    let orders = getOrders();

    orders = orders.map(function(order) {
        if (order.orderNumber === orderNumber) {
            order.status = newStatus;
        }

        return order;
    });

    localStorage.setItem("kk-orders", JSON.stringify(orders));
localStorage.setItem("kk-inventory", JSON.stringify(inventory));

// Update customer shop stock
products.forEach(product => {
    const updatedProduct = inventory.find(
        item => item.id === product.id
    );

    if (updatedProduct) {
        product.stock = Number(updatedProduct.stock);
    }
});

    updateDashboardStats(orders);
    displayOrders(orders);

    alert("Order updated to: " + newStatus);
}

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

    localStorage.setItem("kk-employees", JSON.stringify(employees));

    employeeForm.reset();

    displayEmployees();

    alert("Employee added successfully!");
});

// REMOVE EMPLOYEE
function removeEmployee(employeeId) {
    const confirmed = confirm("Are you sure you want to remove this employee?");

    if (!confirmed) return;

    const employees = getEmployees().filter(function(employee) {
        return employee.id !== employeeId;
    });

    localStorage.setItem("kk-employees", JSON.stringify(employees));

    displayEmployees();

    alert("Employee removed successfully.");
}

// LOAD EMPLOYEES WHEN DASHBOARD OPENS
displayEmployees();

/* =================================
   KLIPPER KING - INVENTORY SYSTEM
================================= */

// INITIAL MERCHANDISE
const defaultInventory = [
    { id: 1, name: "King's Hair Pomade", price: 850, stock: 10 },
    { id: 2, name: "Beard Oil", price: 650, stock: 8 },
    { id: 3, name: "Premium Hair Brush", price: 400, stock: 15 }
];

// LOAD INVENTORY
function getInventory() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("kk-inventory") || "null"
        );

        return Array.isArray(saved) ? saved : defaultInventory;
    } catch (error) {
        return defaultInventory;
    }
}

// DISPLAY INVENTORY
function displayInventory() {
    const container = document.getElementById("inventory-container");

    if (!container) return;

    const inventory = getInventory();

    container.innerHTML = "";

    inventory.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "inventory-item";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "Price: KSh " + product.price.toLocaleString();

        const stock = document.createElement("p");
        stock.textContent = "Available stock: " + product.stock;
        if (product.stock <= 0) {
    stock.classList.add("stock-low");
    stock.textContent = "OUT OF STOCK!";
} else if (product.stock <= 3) {
    stock.classList.add("stock-low");
    stock.textContent += " — LOW STOCK!";
} else {
    stock.textContent += " — IN STOCK";
}

        
        const addButton = document.createElement("button");
        addButton.textContent = "ADD STOCK";

        addButton.addEventListener("click", function() {
            addInventoryStock(product.id);
        });

        card.append(name, price, stock, addButton);
        container.appendChild(card);
    });
}

// ADD STOCK
function addInventoryStock(productId) {
    const amount = Number(
        prompt("How many units would you like to add?")
    );

    if (!Number.isInteger(amount) || amount <= 0) {
        alert("Please enter a valid whole number.");
        return;
    }

    const inventory = getInventory();

    const product = inventory.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    product.stock += amount;

    localStorage.setItem("kk-inventory", JSON.stringify(inventory));

    displayInventory();

    alert("Stock updated successfully!");
}

// LOAD INVENTORY WHEN DASHBOARD OPENS
displayInventory();

