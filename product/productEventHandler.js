import { showAlertWithoutHeading } from "../src/customAlertFiles/customAlert.js";
import addToCart from "./addToCart.js";

export default function productEventHandler(){
    document.addEventListener("click", (e) => {
        if(e.target.closest(".color")){
            if(e.target.closest(".color").querySelector(".selected-color")) {
                e.target.closest(".color").querySelector(".color-tick").classList.remove("selected-color");
                return
            }
            document.querySelector(".selected-color")?.classList.remove("selected-color")
            e.target.closest(".color").querySelector(".color-tick").classList.add("selected-color");
        }

        if(e.target.closest(".size")){
            if(e.target.closest(".size").classList.contains("selected-size")) {
                document.querySelector(".selected-size")?.classList.remove("selected-size")
                console.log("boz");
                return
            }
            document.querySelector(".selected-size")?.classList.remove("selected-size")
            e.target.closest(".size").classList.add("selected-size");
        }

        if(e.target.closest(".add-to-cart-button")){
            const addToCartButton = e.target.closest(".add-to-cart-button");
            if(!document.querySelector(".selected-color") && !document.querySelector(".selected-size")){
                showAlertWithoutHeading("Please select color and size!")
                return
            }
            if(!document.querySelector(".selected-color")){
                showAlertWithoutHeading("Please select color!")
                return
            }
            if(!document.querySelector(".selected-size")){
                showAlertWithoutHeading("Please select size!")
                return
            }
            const params = new URLSearchParams(window.location.search);
            const productId = params.get('productId');

            const color = document.querySelector(".selected-color").closest(".color").id;

            const size = document.querySelector(".selected-size").closest(".size").innerHTML;
            
            addToCart(productId, color, size)
        }
    })
}