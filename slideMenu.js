export default function slideMenu() {
    document.addEventListener("click", e => {
        if (e.target.closest(".right-side-hamburgur-container")) {
            document.querySelector(".nav-items-container").classList.add("fit-in-nav-items-container")
            document.querySelector(".glass-covering-layer").classList.add("fit-in-glass-covering-layer")
            document.documentElement.classList.add("hidden-overflow")
            setTimeout(() => {
                document.querySelector(".nav-items-container").classList.add("move-in-nav-items-container")
                document.querySelector(".glass-covering-layer").classList.add("fade-in-glass-covering-layer")
            }, 0)
            return
        }

        if (e.target.classList.contains("nav-items-container")) return

        if (!e.target.classList.contains("nav-items-container") && !document.querySelector(".nav-items-container").classList.contains("move-in-nav-items-container")) return

        if (!e.target.classList.contains("nav-items-container")) {
            document.querySelector(".nav-items-container").classList.add("move-out-nav-items-container")
            document.querySelector(".glass-covering-layer").classList.add("fade-out-glass-covering-layer")
            document.documentElement.classList.remove("hidden-overflow")
            setTimeout(() => {
                document.querySelector(".nav-items-container").classList.remove("fit-in-nav-items-container")
                document.querySelector(".glass-covering-layer").classList.remove("fit-in-glass-covering-layer")
                document.querySelector(".nav-items-container").classList.remove("move-in-nav-items-container")
                document.querySelector(".glass-covering-layer").classList.remove("fade-in-glass-covering-layer")
                document.querySelector(".nav-items-container").classList.remove("move-out-nav-items-container")
                document.querySelector(".glass-covering-layer").classList.remove("fade-out-glass-covering-layer")
            }, 300)
            return
        }
    })
}