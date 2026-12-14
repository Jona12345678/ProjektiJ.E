let products = [
    {
        id: 1,
        name: "Aurelia Gown",
        category: "Evening",
        price: 89.99,
        image: "images/addedbeige.jpeg"
    },
    {
        id: 2,
        name: "Selene Dress",
        category: "Evening",
        price: 119.99,
        image: "images/brown.jpeg"
    },
    {
        id: 3,
        name: "Solenne Gown",
        category: "Casual",
        price: 59.99,
        image: "images/goldenanash.jpeg"
    },
    {
        id: 4,
        name: "Valerie Dress",
        category: "Party",
        price: 79.99,
        image: "images/kuqint.jpeg"
    },
    {
        id: 5,
        name: "Celeste Gown",
        category: "Evening",
        price: 129.99,
        image: "images/openintadded.jpeg"
    },
    {
        id: 6,
        name: "Mirabel Gown",
        category: "Party",
        price: 69.99,
        image: "images/purebaddedint.jpeg"
    },
    {
        id: 7,
        name: "Nox Lace Gown",
        category: "Casual",
        price: 49.99,
        image: "images/ziprp.jpeg"
    },
    {
        id: 8,
        name: "Sapphire Dress",
        category: "Party",
        price: 99.99,
        image: "images/pureblue.jpeg"
    }
];


function showProducts(list, place) {

    let container = document.getElementById(place);

    if (!container) {
        return;
    }

    container.innerHTML = "";

    for (let i = 0; i < list.length; i++) {

        let product = list[i];

        let card = document.createElement("div");
        card.className = "product";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <p>€${product.price.toFixed(2)}</p>

            <button onclick="addToBag(${product.id})">
                ADD TO BAG
            </button>
        `;

        container.appendChild(card);
    }
}




if (document.getElementById("featured-products")) {
    showProducts(products.slice(0, 4), "featured-products");
}




let selectedCategory = "All";

function filterProducts() {

    let filtered = [];

    for (let i = 0; i < products.length; i++) {

        if (
            selectedCategory === "All" ||
            products[i].category === selectedCategory
        ) {
            filtered.push(products[i]);
        }
    }

   

    let sort = document.getElementById("sort");

    if (sort && sort.value === "low") {
        filtered.sort(function(a, b) {
            return a.price - b.price;
        });
    }

    if (sort && sort.value === "high") {
        filtered.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    showProducts(filtered, "shop-products");

    let total = document.getElementById("product-total");

    if (total) {
        total.textContent = filtered.length + " products found";
    }
}




let filters = document.querySelectorAll(".filter-btn");

filters.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filters.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();
    });
});



let sort = document.getElementById("sort");

if (sort) {
    sort.addEventListener("change", filterProducts);
}


let params = new URLSearchParams(window.location.search);
let category = params.get("category");

if (["Evening", "Casual", "Party"].includes(category)) {

    selectedCategory = category;

    filters.forEach(function(button) {

        if (button.dataset.category === category) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    });
}

filterProducts();




function addToBag(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let found = false;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === id) {
            cart[i].quantity++;
            found = true;
        }
    }

    if (found === false) {

        let product = products.find(function(item) {
            return item.id === id;
        });

        if (!product) {
            return;
        }

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateBag();
    showCart();

    alert("Product added to your bag!");
}




function updateBag() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let bag = document.querySelector(".bag");

    if (!bag) {
        return;
    }

    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count += cart[i].quantity;
    }

    bag.textContent = "BAG (" + count + ")";
}




function showCart() {

    let container = document.getElementById("cart-items");

    if (!container) {
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        container.textContent = "Your bag is empty.";
    }

    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        let price = item.price * item.quantity;

        total += price;

        let row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <span>
                ${item.name} x ${item.quantity}
                - €${price.toFixed(2)}
            </span>

            <button onclick="removeItem(${item.id})">
                Remove
            </button>
        `;

        container.appendChild(row);
    }

    let cartTotal = document.getElementById("cart-total");

    if (cartTotal) {
        cartTotal.textContent = total.toFixed(2);
    }
}




function removeItem(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let newCart = [];

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id !== id) {
            newCart.push(cart[i]);
        }
    }

    localStorage.setItem("cart", JSON.stringify(newCart));

    updateBag();
    showCart();
}




let clearButton = document.getElementById("clear-cart");

if (clearButton) {

    clearButton.addEventListener("click", function() {

        localStorage.removeItem("cart");

        updateBag();
        showCart();
    });
}




updateBag();
showCart(); 
