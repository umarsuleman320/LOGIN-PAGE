let button = document.querySelector(".sign-in .button");

function sign_up(){
    button.addEventListener("click", (event) => {
        let username = document.querySelector(".form-input .username").value;
        let password = document.querySelector(".form-input .username").value;
    console.log(username);    
    console.log(password);    
    });
}

sign_up();