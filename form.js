const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  validateInputs();
});
const validateInputs = () => {
  const usernameValue = username.value.trim();
  const emailValue = email.value.trim();
  console.log(emailValue);
  const passwordValue = password.value.trim();
  const password2Value = password2.value.trim();
  const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector(".error");
    errorDisplay.innerText = message;
  };
  const setSuccess = (element) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector(".error");
    errorDisplay.innerText = "";
  };
  if (usernameValue === "") {
    setError(username, "Username is required");
  } else {
    setSuccess(username);
  }

  if (emailValue === "") {
    setError(email, "Email is required");
  } else {
    setSuccess(email);
  }
  if (passwordValue === "") {
    setError(password, "password is required");
  } else {
    setSuccess(password);
  }
  if (password2Value === "") {
    setError(password2, "password is required");
  } else {
    setSuccess(password2);
  }
  if (password2Value===passwordValue){
    setSuccess(password2)
  }else{
   setError(password2,"Incorrect password");
  }
};
