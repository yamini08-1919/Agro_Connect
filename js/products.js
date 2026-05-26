/* Get Products */

let products = JSON.parse(localStorage.getItem("products")) || [

    {
        id:1,
        name:"Tomato",
        price:40,
        image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337"
    },

    {
        id:2,
        name:"Potato",
        price:30,
        image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655"
    },

    {
        id:3,
        name:"Carrot",
        price:60,
        image:"https://images.unsplash.com/photo-1447175008436-170170753d52"
    }

];

const productList = document.getElementById("product-list");

/* Display Products */

function displayProducts(productArray){

    productList.innerHTML = "";

    productArray.forEach((product) => {

        productList.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card shadow">

                <img src="${product.image}"
                     class="card-img-top"
                     height="250">

                <div class="card-body text-center">

                    <h3>${product.name}</h3>

                    <p>₹${product.price}/kg</p>

                    <button class="btn btn-success me-2"
        onclick="addToCart(${product.id})">

    Add To Cart

</button>

<button class="btn btn-primary"
        onclick="viewDetails(${product.id})">

    View Details

</button>

                </div>

            </div>

        </div>

        `;
    });
}

/* Add To Cart */

function addToCart(id){

    const selectedProduct = products.find(
        (product) => product.id === id
    );

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(selectedProduct);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");
}

/* Search Products */

function searchProducts(){

    const searchValue =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const filteredProducts = products.filter((product) => {

        return product.name
                      .toLowerCase()
                      .includes(searchValue);

    });

    displayProducts(filteredProducts);
}

/* Filter Products */

function filterProducts(type){

    let filteredProducts = [];

    if(type === "low"){

        filteredProducts = products.filter(
            (product) => product.price < 50
        );
    }

    else if(type === "high"){

        filteredProducts = products.filter(
            (product) => product.price >= 50
        );
    }

    else{

        filteredProducts = products;
    }

    displayProducts(filteredProducts);
}

/* Load Products */

displayProducts(products);
/* View Product Details */

function viewDetails(id){

    const product = products.find(
        (item) => item.id === id
    );

    document.getElementById("modalImage").src =
        product.image;

    document.getElementById("modalName").innerText =
        product.name;

    document.getElementById("modalPrice").innerText =
        "₹" + product.price + "/kg";

    const modal =
        new bootstrap.Modal(
            document.getElementById("productModal")
        );

    modal.show();
}