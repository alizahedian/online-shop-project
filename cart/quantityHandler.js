export default function quantityHandler(productSection, action) {
    const mainSection = document.querySelector(".main-section")
    const qtyText = productSection.querySelector(".qty");
    const size = +productSection.querySelector(".size").innerHTML;
    const colorId = +productSection.querySelector(".selected-product-color").id;
    const productPriceText = productSection.querySelector(".price");
    const productPrice = parseFloat(productPriceText.innerHTML.replace(/[^0-9.]/g, ""));
    const totalPriceText = document.querySelector(".total-price");
    const totalPrice = parseFloat(totalPriceText.innerHTML.replace(/[^0-9.]/g, ""));
    const productURL = productSection.querySelector(".selected-product-link").href

    const urlObject = new URL(productURL);
    const params = new URLSearchParams(urlObject.search);
    const productId = +params.get('productId');

    const selectedProducts = JSON.parse(localStorage.getItem("selected-products"));
    let finalProducts = []

    selectedProducts.forEach(element => {
        if (+element.id == productId && +element.size == size && +element.color == colorId) {
            let qty = +element.qty;
            if (action == "DECREASE") {
                let unitPrice = productPrice/qty
                qty--;
                let price = unitPrice * qty;
                let netPrice = totalPrice - unitPrice;
                element.qty = qty
                if (qty == 0) {
                    mainSection.removeChild(productSection);
                    return
                }
                productPriceText.textContent = `${price} $`
                totalPriceText.textContent = `Total Price: ${netPrice} $`
                qtyText.textContent = qty;
            }

            if (action == "INCREASE") {
                let unitPrice = productPrice/qty
                qty++;
                let price = unitPrice * qty;
                let netPrice = totalPrice + unitPrice;
                element.qty = qty
                productPriceText.textContent = `${price} $`
                totalPriceText.textContent = `Total Price: ${netPrice} $`
                qtyText.textContent = qty;
            }
        }
        finalProducts = [...finalProducts, element]
    });
    if(finalProducts.length == 0){
        localStorage.removeItem("selected-products");
        mainSection.removeChild(totalPriceText);
        mainSection.classList.remove("justify-top")
        document.querySelector(".empty-cart-text").classList.remove("hidden-empty-cart")
        return
    }
    localStorage.setItem("selected-products",JSON.stringify(finalProducts))
}