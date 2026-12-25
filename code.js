let isListHidden = false; // Not hide
let cart = [];
const list = document.getElementById("list");
const orderList = document.getElementById("orderList");
const hideListBtn = document.getElementById("hideListBtn");

// Event delegation: product cards are loaded asynchronously from products.json.
const mainElement = document.getElementById("main");
mainElement.addEventListener("click", event => {
    const item = event.target.closest(".item");
    if (item && mainElement.contains(item)) {
        addItem(item.dataset.name, item.dataset.price);
    }
});

hideListBtn.addEventListener("click", () => {
    isListHidden = !isListHidden;

    if (isListHidden === true) {
        console.log("Hide!");
        list.style.transform = "rotateZ(3deg) translateX(-200px)";
    } else {
        console.log("Show!");
        list.style.transform = "rotateZ(-3deg) translateX(20px)";
    }
});

function addItem(name, price) {
    let item = cart.find(item => item.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({name, price, quantity: 1});
    }

    updateList();
}

function updateList() {
    clearList();
    console.log(cart);
    for (let i = 0; i < cart.length; i++) {
        orderList.innerHTML += `<li>${cart[i].name} x${cart[i].quantity}</li>`;
    }
}

function clearList() {
    if (cart.length === 0) { orderList.innerHTML = "<li>Empty...</li>"; }
    else { orderList.innerHTML = ""; }
    console.log("List Cleared.");
}

function clearCart() {
    cart = [];
}

function clearOrder() {
    clearCart();
    updateList();
}

function buy() {
    if (cart.length === 0) {
        alert("Please choose something first.");
    } else {
        alert("You cannot buy anything yet.\nPlease make an account first.");
    }
}
