/* Register Function */

function registerUser(){

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const phone =
        document.getElementById("phone").value;

    const password =
        document.getElementById("password").value;

    const role =
        document.getElementById("role").value;

    if(
        name === "" ||
        email === "" ||
        phone === "" ||
        password === "" ||
        role === ""
    ){

        alert("Please Fill All Fields");

        return;
    }

    /* Get Existing Users */

    let users =
        JSON.parse(localStorage.getItem("users"))
        || [];

    /* Check Existing Email */

    const existingUser = users.find(
        (user) => user.email === email
    );

    if(existingUser){

        alert("Email Already Registered");

        return;
    }

    /* New User */

    const newUser = {

        name:name,

        email:email,

        phone:phone,

        password:password,

        role:role
    };

    /* Add User */

    users.push(newUser);

    /* Save Users */

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Registration Successful");

    window.location.href = "login.html";
}

/* Login Function */

function login(){

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    /* Admin Login */

    if(
        email === "admin@gmail.com" &&
        password === "12345"
    ){

        alert("Admin Login Successful");

        window.location.href =
            "admin.html";

        return;
    }

    /* Get Users */

    let users =
        JSON.parse(localStorage.getItem("users"))
        || [];

    /* Find User */

    const foundUser = users.find((user) => {

        return (
            user.email === email &&
            user.password === password
        );

    });

    if(foundUser){

        /* Save Current User */

        localStorage.setItem(
            "currentUser",
            JSON.stringify(foundUser)
        );

        alert(
            foundUser.role +
            " Login Successful"
        );

        /* Redirect */

        if(foundUser.role === "Farmer"){

            window.location.href =
                "dashboard.html";
        }

        else{

            window.location.href =
                "products.html";
        }
    }

    else{

        alert("Invalid Email or Password");
    }
}