document.addEventListener("DOMContentLoaded", function () {
let cart = JSON.parse(localStorage.getItem("myCart")) || [];
    // Create Cart Sidebar
    document.body.insertAdjacentHTML("beforeend", `
      <div class="cart-overlay"></div>
        <div class="cart-sidebar">
            <div class="cart-header">
                <div class="cart-heading">
                    <h2>Cart<sup id="cartCount">0</sup></h2>
                    <span>Recently viewed</span>
                </div>
                <button class="close-cart">×</button>
            </div>

            <div class="cart-items"></div>
            <div class="cart-footer">
            <button class="clear-cart-btn">
               Clear Cart
              </button>
                <div class="cart-summary">
                    <p>
                        Taxes included and shipping calculated
                        at checkout.
                    </p>
                    <div class="subtotal">
                        <span>Subtotal</span>
                        <strong id="subtotal">Rs.0</strong>
                    </div>
                </div>
                <button class="checkout-btn">
                    ♙ Check out
                </button>
            </div>
        </div>
    `);


    const sidebar = document.querySelector(".cart-sidebar");
    const overlay = document.querySelector(".cart-overlay");
    const cartItems = document.querySelector(".cart-items");

    // Open and Close Sidebar
    function openCart() {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    }

    function closeCart() {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    }

    document.querySelector(".close-cart").addEventListener("click", closeCart);
    overlay.addEventListener("click", closeCart);
    // Save Cart
    function saveCart() {
        localStorage.setItem("myCart", JSON.stringify(cart));
    }
    // Add Product
    function addToCart(product) {
        let existing = cart.find(item =>
    item.id === product.id &&
    item.size === product.size &&
    item.color === product.color
);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        renderCart();
        openCart();
    }
    // Display Products

    function renderCart() {
        cartItems.innerHTML = "";
        let total = 0;
        let count = 0;
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    Your cart is currently empty.
                </div>
            `;}

        cart.forEach((product, index) => {
            let itemTotal = product.price * product.quantity;
            total += itemTotal;
            count += product.quantity;
            cartItems.innerHTML += `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="cart-item-details">
                        <h3>${product.name}</h3>
                        <p>${product.color}</p>
                        <p>${product.size}</p>
                        <strong>
                            Rs.${itemTotal.toLocaleString("en-PK")}
                        </strong>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button data-action="minus" data-index="${index}">
                                −
                            </button>
                            <span>${product.quantity}</span>
                            <button data-action="plus" data-index="${index}">
                                +
                            </button>
                        </div>

                        <button class="remove-item" data-index="${index}">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        });


        document.getElementById("cartCount").textContent = count;
        const bagCount = document.getElementById("bagCount");

if (bagCount) {
    bagCount.textContent = count;
}
        document.getElementById("subtotal").textContent =
            "Rs." + total.toLocaleString("en-PK");
        saveCart();
    }

// Clear All Cart
const clearCartBtn = document.querySelector(".clear-cart-btn");

clearCartBtn.addEventListener("click", function () {
        cart = [];
        renderCart();
});

            // Quantity and Remove Buttons
    cartItems.addEventListener("click", function (e) {

        let index = Number(e.target.dataset.index);
        if (e.target.dataset.action === "plus") {
            cart[index].quantity++;
        }
        else if (e.target.dataset.action === "minus") {
            cart[index].quantity--;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        }
        else if (e.target.classList.contains("remove-item")) {
            cart.splice(index, 1);
        }

        else {
            return;
        }
        renderCart();

    });

    // HOME PAGE: PRODUCT GRID ADD TO CART
document.querySelectorAll(".cart-btn").forEach(button => {
    button.addEventListener("click", function (e) {
        // Prevent product card navigation
        e.preventDefault();
        e.stopPropagation();

        const card = button.closest(".product-card");
        const name = card.querySelector(".product-title").textContent.trim();
        const priceText = card.querySelector(".product-price").textContent;
        const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10);
        const image = card.querySelector(".img-default").src;

        const product = {
            id: name,
            name: name,
            price: price,
            image: image,
            color: "BLACK",
            size: "S"
        };
        addToCart(product);
    });
});
    // Product Details Page

    const addButton = document.querySelector(".add-cart");
    if (addButton) {
        addButton.addEventListener("click", function (e) {
            e.preventDefault();
            const name = document.getElementById("productName").textContent.trim();
            const priceText = document.getElementById("productPrice").textContent;
            const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10);
            const image = document.getElementById("productImage").src;
            // const color = document.querySelector(".color-section p").textContent.trim();
             const selectedColor =
            document.querySelector(".color-circle.active")?.dataset.color || "Black";

            const selectedSize =
                document.querySelector(".sizes button.selected") ||
                document.querySelector(".sizes button:first-child");

            if (!name || !price || !image) {
                alert("Product information is missing!");
                return;
            }
            const product = {
                id: name,
                name: name,
                price: price,
                image: image,
                color:selectedColor,
                size: selectedSize.textContent.trim()
            };
            addToCart(product);
        });
    }

    // Size Selection

    document.querySelectorAll(".sizes button").forEach(button => {
        button.addEventListener("click", function () {
            document.querySelectorAll(".sizes button").forEach(btn => {
                btn.classList.remove("selected");
            });
            button.classList.add("selected");
        });
    });

    // Navbar Cart Button
    const bagButton = document.querySelector(".nav-right button");
    if (bagButton) {
        bagButton.addEventListener("click", openCart);
    }
    // Initial Cart Display
    renderCart();
});
const clearCartBtn = document.querySelector(".clear-cart-btn");

clearCartBtn.addEventListener("click", function () {
        cart = [];
        renderCart();
});