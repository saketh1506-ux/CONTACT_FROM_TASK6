document.getElementById("contactForm").addEventListener("submit",function(event){
    event.preventDefault();

    let isValid=true;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message= document.getElementById("message").value.trim();

    const nameE = document.getElementById("nameError");
    const emailE = document.getElementById("emailError");
    const messageE= document.getElementById("messageError");
    const successM = document.getElementById("successMessage");

    nameE.textContent = "";
    emailE.textContent = "";
    messageE.textContent = "";
    successM.textContent = "";

    if(name===""){
        isValid=false;
        nameE.textContent="Fill the name";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email===""){
        isValid=false;
        emailE.textContent="Fill the email";
    }
     else if (!emailRegex.test(email)) {
    emailE.textContent = "Enter a valid email address";
    isValid = false;
  }

  if(message===""){
    messageE.textContent="Fill the message ";
    isValid=false;
  }

  if(isValid===true){
    successM.textContent="From is submitted";
     document.getElementById("contactForm").reset();
  }


});