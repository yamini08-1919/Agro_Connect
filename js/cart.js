/* Get Cart Data */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* Add Quantity */

cart = cart.map((item) => {

    return {

        ...item,

        quantity: item.quantity || 1
    };

});

const cartItems = document.getElementById("cart-items");

const totalPrice = document.getElementById("total-price");

/* Display Cart */

function displayCart(){

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {

        const itemTotal =
            product.price * product.quantity;

        total += itemTotal;

        cartItems.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card shadow">

                <img src="${product.image}"
                     class="card-img-top"
                     height="250">

                <div class="card-body text-center">

                    <h3>${product.name}</h3>

                    <p class="fw-bold">
                        ₹${product.price}/kg
                    </p>

                    <p>
                        Quantity: ${product.quantity}
                    </p>

                    <!-- Quantity Buttons -->

                    <button class="btn btn-success me-2"
                            onclick="increaseQuantity(${index})">

                        +

                    </button>

                    <button class="btn btn-warning me-2"
                            onclick="decreaseQuantity(${index})">

                        -

                    </button>

                    <button class="btn btn-danger"
                            onclick="removeItem(${index})">

                        Remove

                    </button>

                    <h5 class="mt-3 text-success">

                        Total: ₹${itemTotal}

                    </h5>

                </div>

            </div>

        </div>

        `;
    });

    totalPrice.innerHTML =
        "Grand Total: ₹" + total;

    localStorage.setItem("cart", JSON.stringify(cart));
}

/* Increase Quantity */

function increaseQuantity(index){

    cart[index].quantity++;

    displayCart();
}

/* Decrease Quantity */

function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;
    }

    displayCart();
}

/* Remove Product */

function removeItem(index){

    cart.splice(index, 1);

    displayCart();
}

/* Checkout */

function checkout(){

    if(cart.length === 0){

        alert("Cart Is Empty");

        return;
    }

    /* Get Existing Orders */

    let orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    /* Save Cart Items Into Orders */

    cart.forEach((item) => {

        orders.push(item);

    });

    /* Save Orders */

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    alert("Order Placed Successfully!");

    /* Clear Cart */

    cart = [];

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();

    /* Redirect */

    window.location.href = "orders.html";
}

/* Load Cart */

displayCart();