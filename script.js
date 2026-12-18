
function openAdd() {
    document.getElementById("product-form").reset();
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popup-subtitle").innerText = "NEW INVENTORY";
    document.getElementById("popup-title").innerText = "Add product";
    document.getElementById("save-btn").innerText = "Add product";
}


function openEdit(id) {
    let card = document.getElementById(id);
    let name = card.querySelector("h3").innerText;
    let price = card.querySelector("h4").innerText;
    let category = card.querySelector(".category").innerText;
    let image = card.querySelector("img").getAttribute("src");
    let description = card.querySelector(".detail p").innerText;

    document.getElementById("popup").style.display = "flex";
    document.getElementById("popup-subtitle").innerText = "PRODUCT EDITOR";
    document.getElementById("popup-title").innerText = "Update product";
    document.getElementById("save-btn").innerText = "Save changes";
    document.getElementById("name").value = name;
    document.getElementById("price").value = price.replace("$", "");
    document.getElementById("category").value = category.toLowerCase();
    document.getElementById("image-url").value = image;
    document.getElementById("description").value = description;
}


function closePopup() {
    document.getElementById("popup").style.display = "none";
}
