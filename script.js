const products = [
    {
        name: "Classic White T-Shirt",
        price: 499,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        name: "Premium Black T-Shirt",
        price: 599,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
    },
    {
        name: "Oversized Beige T-Shirt",
        price: 699,
        sizes: ["M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    }
];

const productList = document.getElementById("product-list");

let cart = [];

products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">₹${product.price}</p>

        <select class="size-select">
            <option value="">Select Size</option>
            ${product.sizes.map(size =>
                `<option value="${size}">${size}</option>`
            ).join("")}
        </select>

        <button class="order-btn">ADD TO CART</button>
    `;

    card.querySelector(".order-btn").addEventListener("click", () => {
        const size = card.querySelector(".size-select").value;

        if (!size) {
            alert("Please select your size");
            return;
        }

        cart.push({
            name: product.name,
            price: product.price,
            size: size
        });

        updateCart();
        alert("Product added to cart!");
    });

    productList.appendChild(card);
});

function updateCart() {
    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    document.getElementById("cart-count").textContent = cart.length;
    document.getElementById("cart-total").textContent = total;

    document.getElementById("cart-items").innerHTML =
        cart.map((item, index) => `
            <p>
                ${item.name} - Size: ${item.size}
                - ₹${item.price}
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `).join("");
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}