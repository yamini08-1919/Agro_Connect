/* Get Products From LocalStorage */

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
    }

];

/* Product List */

const adminProductList = document.getElementById("admin-product-list");

/* Display Products */

function displayProducts(){

    adminProductList.innerHTML = "";

    products.forEach((product, index) => {

        adminProductList.innerHTML += `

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

<p class="text-success">
    ${product.category}
</p>

<p>
    ${product.description}
</p>

                    <button class="btn btn-danger"
                            onclick="deleteProduct(${index})">

                        Delete

                    </button>

                </div>

            </div>

        </div>

        `;
    });
}

/* Add Product */

function addProduct(){

    const productName = document.getElementById("productName").value;

    const productPrice = document.getElementById("productPrice").value;

    const productImage = document.getElementById("productImage").value;

    const productCategory = document.getElementById("productCategory").value;

    const productDescription = document.getElementById("productDescription").value;

    if(
    productName === "" ||
    productPrice === "" ||
    productImage === "" ||
    productCategory === "" ||
    productDescription === ""
){

        alert("Please Fill All Fields");

        return;
    }

    const newProduct = {

    id: products.length + 1,

    name: productName,

    price: productPrice,

    image: productImage,

    category: productCategory,

    description: productDescription
};

    products.push(newProduct);

    localStorage.setItem("products", JSON.stringify(products));

    displayProducts();

    alert("Product Added Successfully");

    /* Clear Inputs */

    document.getElementById("productName").value = "";

    document.getElementById("productPrice").value = "";

    document.getElementById("productImage").value = "";

    document.getElementById("productCategory").value = "";

    document.getElementById("productDescription").value = "";
}

/* Delete Product */

function deleteProduct(index){

    products.splice(index, 1);

    localStorage.setItem("products", JSON.stringify(products));

    displayProducts();
}

/* Load Products */

displayProducts();