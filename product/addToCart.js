import { showAlertWithHeading } from "../src/customAlertFiles/customAlert.js";

export default function addToCart(productId, color, size) {
    let pervData = JSON.parse(localStorage.getItem("selected-products"))
    let repeating = false;
    const newProduct = {
        id: productId,
        qty: 1,
        color: color,
        size: size
    }
    if (pervData != null) {
        pervData.forEach(element => {
            if (element.id == productId && element.color == color && element.size == size) {
                element.qty++
                repeating = true;
            }
        });
        if (repeating) {
            localStorage.setItem("selected-products", JSON.stringify(pervData))
            showAlertWithHeading("the product's quantity was increased", "SUCCESS")
        }
        if (!repeating) {
            localStorage.setItem("selected-products", JSON.stringify([...pervData, newProduct]))
            showAlertWithHeading("the product was added to the cart!", "SUCCESS")
        }
    }

    if (pervData == null){
        localStorage.setItem("selected-products", JSON.stringify([newProduct]))
        showAlertWithHeading("the product was added to the cart!", "SUCCESS")
    }

    document.querySelector(".selected-size").classList.remove("selected-size");
    document.querySelector(".selected-color").classList.remove("selected-color")
}