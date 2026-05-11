function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.textContent = cart.length;
    }
}

function addToCart(name, price, button) {
    const cart = getCart();

    cart.push({
        name: name,
        price: price
    });

    saveCart(cart);
    updateCartCount();

    if (button) {
        button.textContent = "Added ✓";

        setTimeout(function () {
            button.textContent = "Add to Cart";
        }, 1500);
    }
}

function showCart() {
    const cart = getCart();
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) {
        return;
    }

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "Total: $0";
        return;
    }

    let total = 0;

    cart.forEach(function (item) {
        total += item.price;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name}</span>
            <strong>$${item.price}</strong>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.textContent = "Total: $" + total;
}

function clearCart() {
    localStorage.removeItem("cart");
    updateCartCount();
    showCart();

    const message = document.getElementById("order-message");

    if (message) {
        message.textContent = "";
    }
}

function checkout() {
    const cart = getCart();
    const message = document.getElementById("order-message");

    if (cart.length === 0) {
        if (message) {
            message.textContent = "Your cart is empty.";
        }
        return;
    }

    localStorage.removeItem("cart");
    updateCartCount();
    showCart();

    if (message) {
        message.textContent = "Payment successful ✓ Thank you for your order!";
    }
}

updateCartCount();
showCart();