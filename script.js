const menuItems = [
    { name: "Espresso", price: 120, category: "coffee" },
    { name: "Cappuccino", price: 150, category: "coffee" },
    { name: "Latte", price: 170, category: "coffee" },
    { name: "Green Tea", price: 100, category: "tea" },
    { name: "Masala Tea", price: 80, category: "tea" },
    { name: "Croissant", price: 90, category: "snacks" },
    { name: "Chocolate Muffin", price: 110, category: "snacks" }
];

let cart = [];
let total = 0;

function displayMenu(items) {
    const menu = document.getElementById("menu");
    menu.innerHTML = "";

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart('${item.name}', ${item.price})">
                Add to Cart
            </button>
        `;

        menu.appendChild(card);
    });
}

function filterMenu(category) {
    if (category === "all") {
        displayMenu(menuItems);
    } else {
        const filtered = menuItems.filter(item => item.category === category);
        displayMenu(filtered);
    }
}

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    const cartItems = document.getElementById("cartItems");
    const li = document.createElement("li");
    li.textContent = `${name} - ₹${price}`;
    cartItems.appendChild(li);

    document.getElementById("totalPrice").textContent = total;
}

displayMenu(menuItems);
