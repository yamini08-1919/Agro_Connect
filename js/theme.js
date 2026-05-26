/* Load Saved Theme */

const savedTheme =
    localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");
}

/* Toggle Theme */

function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    /* Save Theme */

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme", "dark");
    }

    else{

        localStorage.setItem("theme", "light");
    }
}