const themeButton = document.querySelector(".theme-button")
const currentTheme = localStorage.getItem("shop-theme")

switch (currentTheme) {
    case "dark":
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
        document.querySelector(".moon-container").classList.add("hidden-theme")
        break;

    case "light":
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
        document.querySelector(".sun-container").classList.add("hidden-theme")
        break;

    default:
        break;
}

themeButton.addEventListener("click", () => {
    const previousTheme = localStorage.getItem("shop-theme")

    switch (previousTheme) {
        case "dark":
            document.documentElement.classList.add("light");
            document.documentElement.classList.remove("dark");
            document.querySelector(".sun-container").classList.add("hidden-theme")
            document.querySelector(".moon-container").classList.remove("hidden-theme")
            localStorage.setItem("shop-theme", "light")
            break;

        case "light":
            document.documentElement.classList.add("dark");
            document.documentElement.classList.remove("light");
            document.querySelector(".moon-container").classList.add("hidden-theme")
            document.querySelector(".sun-container").classList.remove("hidden-theme")
            localStorage.setItem("shop-theme", "dark")
            break;

        default:
            break;
    }
})