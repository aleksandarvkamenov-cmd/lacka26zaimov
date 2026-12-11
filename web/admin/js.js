
const KEY = "schoolShopData";
const ADMIN_PASSWORD = "1234";

function getData() {
    return JSON.parse(localStorage.getItem(KEY)) || {
        products: [],
        orders: []
    };
}

function saveData(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// ADMIN LOGIN

function login() {
    const password = document.getElementById("password").value;

    if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem("adminLoggedIn", "true");
        openDashboard();
    } else {
        document.getElementById("loginMessage").textContent =
            "❌ Грешна парола!";
    }
}

function openDashboard() {
    document.getElementById("login").hidden = true;
    document.getElementById("dashboard").hidden = false;
    renderDashboard();
}

function logout() {
    sessionStorage.removeItem("adminLoggedIn");
    location.reload();
}

// DASHBOARD

function renderDashboard() {
    const data = getData();

    const revenue = data.orders.reduce(
        (sum, order) => sum + Number(order.total), 0
    );

    const stock = data.products.reduce(
        (sum, product) => sum + Number(product.stock), 0
    );

    document.getElementById("revenue").textContent =
        revenue.toFixed(2) + " лв.";

    document.getElementById("ordersCount").textContent =
        data.orders.length;

    document.getElementById("productsCount").textContent =
        data.products.length;

    document.getElementById("stockCount").textContent = stock;

    renderProducts();
    renderOrders();
}

// ADD PRODUCT

function addProduct() {
    const name = document.getElementById("newName").value.trim();
    const price = Number(document.getElementById("newPrice").value);
    const stock = Number(document.getElementById("newStock").value);

    if (
        !name ||
        !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0
    ) {
        alert("Моля, въведи валидни данни!");
        return;
    }

    const data = getData();

    const newId = Math.max(
        0,
        ...data.products.map(p => Number(p.id) || 0)
    ) + 1;

    data.products.push({
        id: newId,
        name,
        price,
        stock
    });

    saveData(data);

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newStock").value = "";

    renderDashboard();
    alert("Продуктът е добавен успешно! 💙");
}

// SHOW PRODUCTS

function renderProducts() {
    const data = getData();

    document.getElementById("productsTable").innerHTML =
        data.products.map(product => `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${Number(product.price).toFixed(2)} лв.</td>
                <td>${product.stock}</td>
                <td>
                    <button class="edit-btn"
                        onclick="editProduct(${product.id})">
                        ✏️ Редактирай
                    </button>

                    <button class="delete-btn"
                        onclick="deleteProduct(${product.id})">
                        🗑️
                    </button>
                </td>
            </tr>
        `).join("");
}

// EDIT PRODUCT

function editProduct(id) {
    const data = getData();

    const product = data.products.find(p => p.id === id);

    if (!product) return;

    const price = prompt(
        "Нова цена за " + product.name,
        product.price
    );

    if (price === null) return;

    const stock = prompt(
        "Нова наличност:",
        product.stock
    );

    if (stock === null) return;

    const newPrice = Number(price);
    const newStock = Number(stock);

    if (
        !Number.isFinite(newPrice) || newPrice <= 0 ||
        !Number.isInteger(newStock) || newStock < 0
    ) {
        alert("Невалидна цена или наличност!");
        return;
    }

    product.price = newPrice;
    product.stock = newStock;

    saveData(data);
    renderDashboard();

    alert("Промените са запазени! 💙");
}

// DELETE PRODUCT

function deleteProduct(id) {
    if (!confirm("Сигурен ли си, че искаш да изтриеш продукта?")) {
        return;
    }

    const data = getData();

    data.products = data.products.filter(p => p.id !== id);

    saveData(data);
    renderDashboard();
}

// ORDER HISTORY

function renderOrders() {
    const data = getData();

    const ordersList = document.getElementById("ordersList");

    if (data.orders.length === 0) {
        ordersList.innerHTML = "<p>Все още няма поръчки. 💙</p>";
        return;
    }

    ordersList.innerHTML = [...data.orders]
        .reverse()
        .map(order => `
            <div class="order-card">
                <h3>Поръчка #${order.id}</h3>
                <p>📅 ${escapeHTML(order.date)}</p>
                <p>💰 Общо: ${Number(order.total).toFixed(2)} лв.</p>

                <p>Продукти:</p>

                <ul>
                    ${order.items.map(item => `
                        <li>
                            ${escapeHTML(item.name)} -
                            ${item.quantity} бр.
                            (${Number(item.price).toFixed(2)} лв./бр.)
                        </li>
                    `).join("")}
                </ul>
            </div>
        `).join("");
}

// START

if (sessionStorage.getItem("adminLoggedIn") === "true") {
    openDashboard();
}
