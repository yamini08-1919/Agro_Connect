/* Cart Data */

const cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

/* Calculate Total */

let total = 0;

cart.forEach((item) => {

    total += item.price * item.quantity;

});

/* Display Total */

document.getElementById("paymentTotal")
.innerText =
"Total Amount: ₹" + total;

/* Show UPI */

function showUPI(){

    document.getElementById("upiSection")
        .style.display = "block";

    document.getElementById("cardSection")
        .style.display = "none";
}

/* Show Card */

function showCard(){

    document.getElementById("upiSection")
        .style.display = "none";

    document.getElementById("cardSection")
        .style.display = "block";
}

/* Payment */

function makePayment(){

    /* Get Existing Orders */

    let orders =
        JSON.parse(localStorage.getItem("orders"))
        || [];

    /* Save Cart To Orders */

    cart.forEach((item) => {

        orders.push(item);

    });

    /* Save Orders */

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    /* Clear Cart */

    localStorage.removeItem("cart");

    alert("Payment Successful!");

    window.location.href =
        "success.html";
}