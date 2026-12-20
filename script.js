const API = "https://fakestoreapi.com/products";

let products = [];
let selectedProduct = null;

async function getProducts() {
    try {
        let response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();
        displayProducts(products);
    } catch (error) {
        document.getElementById("status").innerText = "Failed to load products.";
        console.log(error);
    }
}

function displayProducts(data) {
    let container = document.getElementById("product-list");
    let template = document.getElementById("product-template");

    container.innerHTML = "";

    for (let product of data) {
        let card = template.content.cloneNode(true);

        card.querySelector(".category").innerText = product.category;
        card.querySelector("img").src = product.image;
        card.querySelector("img").alt = product.title;
        card.querySelector("h3").innerText = product.title;
        card.querySelector("h4").innerText = "$" + Number(product.price).toFixed(2);
        card.querySelector(".detail p").innerText = product.description;

        card.querySelector(".edit-btn").onclick = function() {
            openEdit(product);
        };

        card.querySelector(".delete-btn").onclick = function() {
            deleteProduct(product);
        };

        container.appendChild(card);
    }

    document.getElementById("product-count").innerText = data.length + " products";
    document.getElementById("status").innerText = data.length === 0 ? "No products found." : "";
}

function openAdd() {
    selectedProduct = null;

    document.getElementById("product-form").reset();
    document.getElementById("popup-subtitle").innerText = "NEW INVENTORY";
    document.getElementById("popup-title").innerText = "Add product";
    document.getElementById("save-btn").innerText = "Add product";
    document.getElementById("popup").style.display = "flex";
}

function openEdit(product) {
    selectedProduct = product;

    document.getElementById("popup-subtitle").innerText = "PRODUCT EDITOR";
    document.getElementById("popup-title").innerText = "Update product";
    document.getElementById("save-btn").innerText = "Save changes";

    document.getElementById("name").value = product.title;
    document.getElementById("price").value = product.price;
    document.getElementById("category").value = product.category;
    document.getElementById("image-url").value = product.image;
    document.getElementById("description").value = product.description;

    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

async function saveProduct(event) {
    event.preventDefault();

    let productData = {
        title: document.getElementById("name").value,
        price: Number(document.getElementById("price").value),
        category: document.getElementById("category").value,
        image: document.getElementById("image-url").value,
        description: document.getElementById("description").value
    };

    let button = document.getElementById("save-btn");
    button.disabled = true;

    try {
        if (selectedProduct === null) {
            await addProduct(productData);
        } else {
            await updateProduct(selectedProduct, productData);
        }

        searchProduct();
        closePopup();
    } catch (error) {
        alert("Failed to save product.");
        console.log(error);
    } finally {
        button.disabled = false;
    }
}

async function addProduct(productData) {
    let response = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(productData)
    });

    if (!response.ok) {
        throw new Error("Failed to add product");
    }

    let newProduct = await response.json();

    productData.id = newProduct.id;
    productData.isNew = true;

    products.push(productData);

    alert("Product added successfully!");
}

async function updateProduct(product, productData) {
    let response = await fetch(API + "/" + product.id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(productData)
    });

    if (!response.ok && !(product.isNew && response.status === 404)) {
        throw new Error("Failed to update product");
    }

    product.title = productData.title;
    product.price = productData.price;
    product.category = productData.category;
    product.image = productData.image;
    product.description = productData.description;

    alert("Product updated successfully!");
}

async function deleteProduct(product) {
    let confirmation = confirm("Are you sure you want to delete this product?");

    if (!confirmation) {
        return;
    }

    try {
        let response = await fetch(API + "/" + product.id, {
            method: "DELETE"
        });

        if (!response.ok && !(product.isNew && response.status === 404)) {
            throw new Error("Failed to delete product");
        }

        let index = products.indexOf(product);

        if (index !== -1) {
            products.splice(index, 1);
        }

        searchProduct();
        alert("Product deleted successfully!");
    } catch (error) {
        alert("Failed to delete product.");
        console.log(error);
    }
}

function searchProduct() {
    let keyword = document.getElementById("search-input").value.toLowerCase();

    let result = products.filter(function(product) {
        return product.title.toLowerCase().includes(keyword);
    });

    displayProducts(result);
}

getProducts();