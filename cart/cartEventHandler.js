import quantityHandler from "./quantityHandler.js"

export default function cartEventHandler(){
    document.addEventListener("click", e => {
        if(e.target.closest(".decrease-qty-button")){
            const productSection = e.target.closest(".selected-product-container")
            quantityHandler(productSection, "DECREASE");
        }

        if(e.target.closest(".increase-qty-button")){
            const productSection = e.target.closest(".selected-product-container")
            quantityHandler(productSection, "INCREASE");
        }
    })
}