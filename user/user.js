import slideMenu from "../slideMenu.js";
import fetchMethod from "../src/ipFiles/fetchMethod.js";
import userEventsHandler from "./userEventsHandler.js";

userEventsHandler()

slideMenu()

const loader = document.getElementById('page-loader');

const userInfo = JSON.parse(localStorage.getItem("user-info"))
const mainForm = document.querySelector(".main-form")

if (!userInfo) {
    loader.classList.add('loader-hidden');
}

if (userInfo) {

    const rawToken = localStorage.getItem("user-login-token");
    const cleanToken = rawToken ? rawToken.replace(/^"|"$/g, '').trim() : null;

    const response = await fetchMethod("user", "GET", {
        headers: {
            "Authorization": `Bearer ${cleanToken}`
        }
    })
    if (response.status == 417) {
        loader.classList.add('loader-hidden');
    }

    if (response.status != 417) {
        const userResponse = response.data.data[0]

        mainForm.innerHTML = ""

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
    }
}