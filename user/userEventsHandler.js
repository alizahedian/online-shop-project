import {
    showAlertWithHeading,
    showAlertWithoutHeading
} from "../src/customAlertFiles/customAlert.js";
import fetchMethod from "../src/ipFiles/fetchMethod.js";

export default function userEventsHandler() {
    document.addEventListener("focusin", (e) => {
        if (e.target.closest(".user-input-section")) {
            const inputTitle = e.target.closest(".user-input-section").querySelector(".user-input-title");
            const input = e.target.closest(".user-input-section").querySelector(".user-input");
            input.classList.remove("empty-input")
            inputTitle.classList.add("selected-input-title");
        }
    })

    document.addEventListener("focusout", e => {
        if (e.target.closest(".user-input-section")) {
            const inputValue = e.target.closest(".user-input-section").querySelector(".user-input").value;
            if (inputValue != "") return
            const inputTitle = e.target.closest(".user-input-section").querySelector(".user-input-title");
            inputTitle.classList.remove("selected-input-title");
        }
    })

    document.addEventListener("click", async (e) => {
        if (e.target.classList.contains("signup-button")) {
            e.preventDefault();
            let emptyInput = false;
            const inputs = document.querySelectorAll(".user-input");
            inputs.forEach(input => {
                if (input.value.trim() == "") {
                    input.classList.remove("empty-input");
                    input.value = "";
                    const selectedInputText = input.closest(".user-input-section").querySelector(".selected-input-title");
                    selectedInputText?.classList.remove("selected-input-title");
                    requestAnimationFrame(() => {
                        input.classList.add("empty-input");
                    })
                    emptyInput = true;
                }
            })
            if (emptyInput) return

            if (document.querySelector("#password").value != document.querySelector("#repeat-password").value) {
                showAlertWithoutHeading("Your passwords don't match")
                return
            }

            const user = {
                "address": document.querySelector("#address").value.trim(),
                "customerId": 0,
                "firstName": document.querySelector("#first-name").value.trim(),
                "id": 0,
                "lastName": document.querySelector("#last-name").value.trim(),
                "oldPassword": "",
                "password": document.querySelector("#password").value.trim(),
                "phone": document.querySelector("#phone-number").value.trim(),
                "postalCode": document.querySelector("#postal-card").value.trim(),
                "repeatPassword": document.querySelector("#repeat-password").value.trim(),
                "token": "",
                "username": document.querySelector("#username").value.trim()
            }

            const loader = document.getElementById('page-loader');
            loader.classList.remove('loader-hidden');

            const response = await fetchMethod("user/register", "POST", {
                body: JSON.stringify(user)
            })

            console.log(response);
            if (response.status == 400) {
                showAlertWithHeading("the username already exists! please try another one", "400 || BAD REQUEST")
                loader.classList.add('loader-hidden');
                return
            }
            if (response.status == 401) {
                showAlertWithHeading("please contact us", "401 || UNAUTHORIZED")
                loader.classList.add('loader-hidden');
                return
            }
            if (response.status == 403) {
                showAlertWithHeading("you are not allowed to creat account. please contact us", "403 || FORBIDDEN")
                loader.classList.add('loader-hidden');
                return
            }
            if (response.status == 404) {
                showAlertWithHeading("the web server was not found", "404 || NOT FOUND")
                loader.classList.add('loader-hidden');
                return
            }

            const userResponse = response.data.data[0]

            localStorage.setItem("user-info", JSON.stringify(userResponse.customer))
            const mainForm = document.querySelector(".main-form")
            mainForm.innerHTML = "";

            const welcomeText = document.createElement("h2")
            welcomeText.classList.add("welcome-login-text")
            welcomeText.textContent = `Welcome ${userResponse.customer.firstName} ${userResponse.customer.lastName}`

            mainForm.appendChild(welcomeText)

            const buttonsHandler = document.createElement("section")
            buttonsHandler.classList.add("buttons-handler")

            const logoutButton = document.createElement("button")
            logoutButton.classList.add("logout-button")
            logoutButton.textContent = "Logout";
            buttonsHandler.appendChild(logoutButton)

            mainForm.appendChild(buttonsHandler)


            loader.classList.add('loader-hidden');
            const loginData = await fetchMethod("user/login", "POST", {
                body: JSON.stringify(user)
            })
            localStorage.setItem("user-login-token", loginData.data.data[0].token)
        }

        if (e.target.classList.contains("eye-icon")) {
            const inputContainer = e.target.closest(".user-input-section");
            const userInput = inputContainer.querySelector(".user-input");
            e.target.classList.toggle("reveal-password");

            if (userInput.type == "password") {
                console.log(true);
                userInput.type = "text"
            } else {
                userInput.type = "password"
            }
        }

        if (e.target.classList.contains("logout-button")) {
            e.preventDefault()

            localStorage.removeItem("user-login-token");
            localStorage.removeItem("user-info");


            window.location.href = window.location.href;
        }

        if (e.target.classList.contains("change-signup-button")) {
            e.preventDefault()
            const emptyInputs = document.querySelectorAll(".empty-input");
            emptyInputs?.forEach(element => {
                element.classList.remove("empty-input")
            })
            const loader = document.getElementById('page-loader');
            loader.classList.remove('loader-hidden');

            setTimeout(() => {
                document.querySelector(".welcome-text").textContent = "Login";
                const changeSignupText = document.querySelector(".change-state-text");
                changeSignupText.innerHTML = ""
                changeSignupText.textContent = "don't have an account? "

                const changeLoginButton = document.createElement("button");
                changeLoginButton.classList.add("change-login-button");
                changeLoginButton.textContent = "Sign Up"

                changeSignupText.appendChild(changeLoginButton);

                const signupButton = document.querySelector(".signup-button");
                signupButton.textContent = "Login";
                signupButton.classList.remove("signup-button");
                signupButton.classList.add("login-button");
            }, 300);


            setTimeout(() => {
                loader.classList.add('loader-hidden');
            }, 400);
        }

        if (e.target.classList.contains("change-login-button")) {
            e.preventDefault()
            const emptyInputs = document.querySelectorAll(".empty-input");
            emptyInputs?.forEach(element => {
                element.classList.remove("empty-input")
            })
            const loader = document.getElementById('page-loader');
            loader.classList.remove('loader-hidden');

            setTimeout(() => {
                document.querySelector(".welcome-text").textContent = "Sign Up";
                const changeSignupText = document.querySelector(".change-state-text");
                changeSignupText.innerHTML = ""
                changeSignupText.textContent = "already have an account? "

                const changeLoginButton = document.createElement("button");
                changeLoginButton.classList.add("change-signup-button");
                changeLoginButton.textContent = "Login"

                changeSignupText.appendChild(changeLoginButton);

                const signupButton = document.querySelector(".login-button");
                signupButton.textContent = "Sign Up";
                signupButton.classList.remove("login-button");
                signupButton.classList.add("signup-button");
            }, 300);


            setTimeout(() => {
                loader.classList.add('loader-hidden');
            }, 400);
        }

        if (e.target.classList.contains("login-button")) {
            e.preventDefault();
            const emptyInputs = document.querySelectorAll(".empty-input");
            emptyInputs?.forEach(element => {
                element.classList.remove("empty-input")
            })
            e.preventDefault();
            let emptyInput = false;
            const inputs = document.querySelectorAll(".user-input");
            inputs.forEach(input => {
                if (input.value.trim() == "") {
                    input.classList.remove("empty-input");
                    input.value = "";
                    const selectedInputText = input.closest(".user-input-section").querySelector(".selected-input-title");
                    selectedInputText?.classList.remove("selected-input-title");
                    requestAnimationFrame(() => {
                        input.classList.add("empty-input");
                    })
                    emptyInput = true;
                }
            })
            if (emptyInput) return

            if (document.querySelector("#password").value != document.querySelector("#repeat-password").value) {
                showAlertWithoutHeading("Your passwords don't match")
                return
            }

            const user = {
                "address": document.querySelector("#address").value.trim(),
                "customerId": 0,
                "firstName": document.querySelector("#first-name").value.trim(),
                "id": 0,
                "lastName": document.querySelector("#last-name").value.trim(),
                "oldPassword": "",
                "password": document.querySelector("#password").value.trim(),
                "phone": document.querySelector("#phone-number").value.trim(),
                "postalCode": document.querySelector("#postal-card").value.trim(),
                "repeatPassword": document.querySelector("#repeat-password").value.trim(),
                "token": "",
                "username": document.querySelector("#username").value.trim()
            }

            const loader = document.getElementById('page-loader');
            loader.classList.remove('loader-hidden');

            const response = await fetchMethod("user/login", "POST", {
                body: JSON.stringify(user)
            })

            if (response.status == 400) {
                showAlertWithHeading("the username already exists! please try another one", "400 || BAD REQUEST")
                loader.classList.add('loader-hidden');
                return
            }
            if (response.status == 401) {
                showAlertWithHeading("please contact us", "401 || UNAUTHORIZED")
                loader.classList.add('loader-hidden');
                return
            }
            if (response.status == 403) {
                showAlertWithHeading("you are not allowed to creat account. please contact us", "403 || FORBIDDEN")
                loader.classList.add('loader-hidden');
                return
            }
            if (response.status == 404) {
                showAlertWithHeading("you have't create an account yet", "404 || NOT FOUND")
                loader.classList.add('loader-hidden');
                return
            }

            const userResponse = response.data.data[0]
            console.log(userResponse);

            localStorage.setItem("user-info", JSON.stringify(userResponse))
            localStorage.setItem("user-login-token", userResponse.token)
            const mainForm = document.querySelector(".main-form")
            mainForm.innerHTML = "";

            const welcomeText = document.createElement("h2")
            welcomeText.classList.add("welcome-login-text")
            welcomeText.textContent = `Welcome ${userResponse.username} ${userResponse.lastName}`

            mainForm.appendChild(welcomeText)

            const buttonsHandler = document.createElement("section")
            buttonsHandler.classList.add("buttons-handler")

            const logoutButton = document.createElement("button")
            logoutButton.classList.add("logout-button")
            logoutButton.textContent = "Logout";
            buttonsHandler.appendChild(logoutButton)

            mainForm.appendChild(buttonsHandler)


            loader.classList.add('loader-hidden');
        }
    })
}