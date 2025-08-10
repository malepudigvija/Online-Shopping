function loadCategories() {
    fetch("https://fakestoreapi.com/products/categories")
        .then(response => response.json())
        .then(categories => {
            categories.unshift("ALL");
            categories.forEach(category => {
                const option = document.createElement("option");
                option.text = category.toUpperCase();
                option.value = category;
                document.querySelector("#lstcategory").appendChild(option);
            });
        });
}

// Load products from API
function loadProducts(url) {
    document.querySelector("main").innerHTML = "";
    fetch(url)
        .then(response => response.json())
        .then(products => {
            products.forEach(product => {
                const div = document.createElement("div");
                div.className = "card m-2 p-2";
                div.style.width = "200px";
                div.innerHTML = `
                    <img src="${product.image}" height="130px" class="card-img-top">
                    <div class="card-header" style="height:150px">
                        <p>${product.title}</p>
                    </div>
                    <div class="card-body">
                        <dl>
                            <dt>Price</dt>
                            <dd>${product.price}</dd>
                            <dt>Rating</dt>
                            <dd>
                                <span class="bi bi-star-fill text-success"></span>
                                ${product.rating.rate} [${product.rating.count}]
                            </dd>
                        </dl>
                    </div>
                    <div class="card-footer">
                        <button onclick="AddClick(${product.id})" class="btn btn-danger w-100">
                            <span class="bi bi-cart2"></span> Add to cart
                        </button>
                    </div>
                `;
                document.querySelector("main").appendChild(div);
            });
        });
}

// Handle category change
function CategoryChange() {
    const categoryName = document.querySelector("#lstcategory").value;
    const url = categoryName === "ALL"
        ? "https://fakestoreapi.com/products"
        : `https://fakestoreapi.com/products/category/${categoryName}`;
    loadProducts(url);
}

// Initial load of categories and products
function bodyLoad() {
    loadCategories();
    loadProducts("https://fakestoreapi.com/products");
    GetItemsCount();
}

// Cart functionality
const cartItems = [];
function GetItemsCount() {
    document.querySelector("#lblcount").textContent = cartItems.length;
}

function AddClick(id) {
    fetch(`https://fakestoreapi.com/products/${id}`)
        .then(response => response.json())
        .then(product => {
            cartItems.push(product);
            alert(`${product.title}\nAdded to cart`);
            GetItemsCount();
        });
}

function ShowCartItems() {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";
    cartItems.forEach(item => {
        const tr = document.createElement("tr");
        const tdTitle = document.createElement("td");
        const tdPrice = document.createElement("td");
        const tdPhoto = document.createElement("td");

        tdTitle.textContent = item.title;
        tdPrice.textContent = item.price;
        tdPhoto.innerHTML = `<img src="${item.image}" width="50px" height="50px">`;

        tr.appendChild(tdTitle);
        tr.appendChild(tdPrice);
        tr.appendChild(tdPhoto);
        tbody.appendChild(tr);
    });
}