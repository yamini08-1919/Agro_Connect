/* Load Existing User */

const user =
    JSON.parse(localStorage.getItem("currentUser")) || {};

/* Input Fields */

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");

const profilePhone =
    document.getElementById("profilePhone");

const profileImagePreview =
    document.getElementById("profileImagePreview");

/* Display Existing Data */

profileName.value = user.name || "";

profileEmail.value = user.email || "";

profilePhone.value = user.phone || "";

if(user.image){

    profileImagePreview.src = user.image;
}

/* Upload Image Preview */

function loadImage(event){

    const reader = new FileReader();

    reader.onload = function(){

        profileImagePreview.src =
            reader.result;
    };

    reader.readAsDataURL(
        event.target.files[0]
    );
}

/* Save Profile */

function saveProfile(){

    const updatedUser = {

        ...user,

        name: profileName.value,

        email: profileEmail.value,

        phone: profilePhone.value,

        image: profileImagePreview.src
    };

    localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
    );

    alert("Profile Updated Successfully");
}

/* Logout */

function logout(){

    localStorage.removeItem("user");

    alert("Logged Out Successfully");

    window.location.href = "login.html";
}
/* Remove Profile Image */

function removeProfileImage(){

    profileImagePreview.src =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

    const updatedUser = {

        ...user,

        image:
        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    };

    localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
    );

    alert("Profile Image Removed");
}