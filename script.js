////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

let products = [];

// Your Custom Clothing API
const API_URL = "http://localhost:3000/api/products";

async function fetchProducts() {
    try {
        const params = new URLSearchParams(window.location.search);
        const productId = Number(params.get("id"));

        if (!productId) {
            console.log("Product ID is missing");
            return;
        }

        // Fetch selected product from your API
        const response = await fetch(`${API_URL}/${productId}`);

        if (!response.ok) {
            throw new Error("Failed to fetch product");
        }

        const selectedProduct = await response.json();
        document.querySelector("#productName").textContent =
            selectedProduct.name;
        document.querySelector("#productPrice").textContent =
            "Rs. " + Number(selectedProduct.price).toLocaleString("en-PK");
        // document.querySelector("#productColor").textContent =
        //     selectedProduct.color;
        document.querySelector("#productColor").textContent = "Black";
        document.querySelector("#productDescription").textContent =
            selectedProduct.description;

        const mainImage = document.querySelector("#productImage");
        const thumbnailImages = document.querySelector("#thumbnailImages");

        if (mainImage && thumbnailImages) {

            const images = selectedProduct.images || [];

            thumbnailImages.innerHTML = "";

            if (images.length > 0) {
                mainImage.src = images[0];

                mainImage.alt = selectedProduct.name;

                images.slice(0, 5).forEach(image => {

                    const img = document.createElement("img");

                    img.src = image;
                    img.alt = selectedProduct.name;

                    img.addEventListener("click", function () {
                        mainImage.src = image;
                    });

                    thumbnailImages.appendChild(img);
                });

            } else {
                mainImage.removeAttribute("src");
            }
        }

    } catch (error) {
        console.log("Error fetching products:", error);
    }
}

fetchProducts();


document.querySelectorAll(".product-card").forEach(card => {

    card.addEventListener("click", function () {

        const productId = card.dataset.id;

        if (productId) {
            window.location.href = `product.html?id=${productId}`;
        }

    });

});

const colorCircles = document.querySelectorAll(".color-circle");
const productColor = document.querySelector("#productColor");

let selectedColor = "Black";

colorCircles.forEach((circle) => {

    circle.addEventListener("click", () => {

        colorCircles.forEach((item) => {
            item.classList.remove("active");
        });

        circle.classList.add("active");

        selectedColor = circle.dataset.color;

        productColor.textContent = selectedColor;

        console.log("Selected Color:", selectedColor);

    });

});

const announcements = [
    "CASH ON DELIVERY AVAILABLE",
    "FREE SHIPPING ON PREPAID ORDERS",
    "SECURE PAYMENTS VIA JAZZ CASH & DEBIT/CREDIT CARDS"
];
const announcementText = document.querySelector("#announcementText");
if (announcementText) {
    let currentIndex = 0;
    function showAnnouncement() {

        announcementText.textContent = announcements[currentIndex];
        announcementText.classList.remove("hide");
        announcementText.classList.add("show");

        setTimeout(() => {

            announcementText.classList.remove("show");
            announcementText.classList.add("hide");

            setTimeout(() => {
                currentIndex = (currentIndex + 1) % announcements.length;
                showAnnouncement();
            }, 800);
        }, 3000);
    }

    showAnnouncement();
}

document.addEventListener("DOMContentLoaded", function () {


let shopbuttons = document.getElementById("btn");
if (shopbuttons) {
    shopbuttons.addEventListener("click", function () {
        window.location.href = "product.html";
    });
}
})