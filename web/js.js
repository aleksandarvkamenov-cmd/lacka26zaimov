
const products = [
    { name: "🥪 Сандвич", price: 3.50 },
    { name: "🌭 Хотдог", price: 4.00 },
    { name: "🍕 Пица", price: 3.00 },
    { name: "🥐 Кроасан", price: 2.00 },
    { name: "🥤 Сок", price: 2.50 },
    { name: "💧 Вода", price: 1.00 },
    { name: "🍫 Шоколад", price: 2.80 },
    { name: "🍪 Бисквити", price: 1.50 },
    { name: "🧁 Мъфин", price: 2.50 }
];

let cart = [];

function showMenu() {
    const menu = document.getElementById("menu");

    menu.innerHTML = products.map((product, index) => `
        <div class="product">
            <span>
                ${product.name} - ${product.price.toFixed(2)} лв.
            </span>
            <button onclick="addToCart(${index})">
                Добави +
            </button>
        </div>
    `).join("");
}

function addToCart(index) {
    cart.push(products[index]);
    showCart();
}

function showCart() {
    const cartElement = document.getElementById("cart");

    cartElement.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <span>
                ${item.name} - ${item.price.toFixed(2)} лв.
            </span>
            <button onclick="removeItem(${index})">
                ❌
            </button>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    document.getElementById("total").textContent =
        "Общо: " + total.toFixed(2) + " лв.";
}

function removeItem(index) {
    cart.splice(index, 1);
    showCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Количката е празна! 💙");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    alert(
        "Благодарим за поръчката! 💙\n" +
        "Обща сума: " + total.toFixed(2) + " лв."
    );

    cart = [];
    showCart();
}

showMenu();
showCart();
