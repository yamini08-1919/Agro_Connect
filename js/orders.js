/* Get Orders */

const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

const orderList =
    document.getElementById("order-list");

/* Display Orders */

function displayOrders(){

    orderList.innerHTML = "";

    if(orders.length === 0){

        orderList.innerHTML = `

        <h3 class="text-center">

            No Orders Found

        </h3>

        `;

        return;
    }

    orders.forEach((order, index) => {

        orderList.innerHTML += `

        <div class="col-md-6 mb-4">

            <div class="card shadow">

                <div class="card-body">

                    <h3 class="text-success">

                        Order #${index + 1}

                    </h3>

                    <p>

                        Product:
                        ${order.name}

                    </p>

                    <p>

                        Price:
                        ₹${order.price}

                    </p>

                    <p>

                        Quantity:
                        ${order.quantity}

                    </p>

                    <h5 class="text-success">

                        Total:
                        ₹${order.price * order.quantity}

                    </h5>

                    <button class="btn btn-primary"
                            onclick="printInvoice(${index})">

                        Print Invoice

                    </button>

                </div>

            </div>

        </div>

        `;
    });
}

/* Print Invoice */

function printInvoice(index){

    const order = orders[index];

    const invoiceWindow =
        window.open("", "_blank");

    invoiceWindow.document.write(`

        <html>

        <head>

            <title>
                Invoice
            </title>

        </head>

        <body>

            <h1>
                AgroConnect Invoice
            </h1>

            <hr>

            <h3>
                Product:
                ${order.name}
            </h3>

            <h3>
                Price:
                ₹${order.price}
            </h3>

            <h3>
                Quantity:
                ${order.quantity}
            </h3>

            <h2>
                Total:
                ₹${order.price * order.quantity}
            </h2>

            <hr>

            <h3>
                Thank You For Shopping!
            </h3>

        </body>

        </html>

    `);

    invoiceWindow.print();
}

/* Load Orders */

displayOrders();