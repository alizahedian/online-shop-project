import slideMenu from "../slideMenu.js";
import fetchMethod from "../src/ipFiles/fetchMethod.js";
import cartEventHandler from "./cartEventHandler.js";

slideMenu()

async function renderCart() {
    const storedProducts = localStorage.getItem("selected-products");
    const selectedProducts = storedProducts ? JSON.parse(storedProducts) : [];

    const products = [];
    const productsPrices = [];
    const errors = [];

    for (const element of selectedProducts) {
        try {
            const productData = await fetchMethod(`product/${element.id}`, "GET");

            if (productData.status == 200 && productData.data && productData.data.data) {
                products.push({
                    fetchedData: productData.data.data[0],
                    size: element.size,
                    color: element.color,
                    qty: element.qty
                });
            } else {
                errors.push(productData.status);
            }
        } catch (error) {
            console.error(`خطا در دریافت محصول ${element.id}:`, error);
            errors.push("Network Error");
        }
    }

    if (products.length === 0) {
        const loader = document.getElementById('page-loader');
        if (loader) loader.classList.add('loader-hidden');
        return
    };

    const fragment = document.createDocumentFragment();

    products.forEach(item => {
        const productData = item.fetchedData;

        const selectedProductContainer = document.createElement("section");
        selectedProductContainer.classList.add("selected-product-container");

        const productLink = document.createElement("a");
        productLink.href = `../product/?productId=${productData.id}`;
        productLink.classList.add("selected-product-link");

        const selectedProductImageContainer = document.createElement("section");
        selectedProductImageContainer.classList.add("selected-product-image-container");

        const selectedProductImage = document.createElement("img");
        selectedProductImage.classList.add("selected-product-image");
        selectedProductImage.src = productData.image;
        selectedProductImage.alt = productData.title;

        selectedProductImageContainer.appendChild(selectedProductImage);
        productLink.appendChild(selectedProductImageContainer);

        const selectedProductTitle = document.createElement("h3");
        selectedProductTitle.classList.add("selected-product-title");
        selectedProductTitle.textContent = productData.title;
        productLink.appendChild(selectedProductTitle);

        selectedProductContainer.appendChild(productLink);

        const qtyContainer = document.createElement("section");
        qtyContainer.classList.add("qty-container");

        const qtyText = document.createElement("p");
        qtyText.classList.add("qty-text");
        qtyText.textContent = "Quantity";
        qtyContainer.appendChild(qtyText);

        const qty = document.createElement("p");
        qty.classList.add("qty");
        qty.textContent = item.qty;
        qtyContainer.appendChild(qty);

        const decreaseQtyButton = document.createElement("button");
        decreaseQtyButton.classList.add("decrease-qty-button");
        decreaseQtyButton.textContent = "-";

        const increaseQtyButton = document.createElement("button");
        increaseQtyButton.classList.add("increase-qty-button");
        increaseQtyButton.textContent = "+";

        selectedProductContainer.appendChild(decreaseQtyButton);
        selectedProductContainer.appendChild(qtyContainer);
        selectedProductContainer.appendChild(increaseQtyButton);

        const sizeContainer = document.createElement("section");
        sizeContainer.classList.add("size-container");

        const sizeText = document.createElement("p");
        sizeText.classList.add("size-text");
        sizeText.textContent = "Size";
        sizeContainer.appendChild(sizeText);

        const size = document.createElement("p");
        size.classList.add("size");
        size.textContent = item.size;
        sizeContainer.appendChild(size);

        selectedProductContainer.appendChild(sizeContainer);

        const colorSection = document.createElement("section");
        colorSection.classList.add("selected-product-color");

        if (productData.colors) {
            productData.colors.forEach(colorItem => {
                if (colorItem.id == item.color) {
                    colorSection.style.backgroundColor = `#${colorItem.hexValue}`;
                    colorSection.id = colorItem.id;
                }
            });
        }
        selectedProductContainer.appendChild(colorSection);

        const priceContainer = document.createElement("section");
        priceContainer.classList.add("price-container");

        const priceText = document.createElement("p");
        priceText.classList.add("price-text");
        priceText.textContent = "price";
        priceContainer.appendChild(priceText);

        const finalPrice = item.qty * productData.price;
        productsPrices.push(finalPrice)
        const price = document.createElement("p");
        price.classList.add("price");
        price.textContent = `${finalPrice} $`;
        priceContainer.appendChild(price);

        selectedProductContainer.appendChild(priceContainer);

        fragment.appendChild(selectedProductContainer);
    });

    let totalPrice = 0;
    productsPrices.forEach(price => {
        totalPrice += price
    })

    const totalPriceText = document.createElement("h4")
    totalPriceText.classList.add("total-price");
    totalPriceText.textContent = `Total Price: ${totalPrice} $`
    fragment.appendChild(totalPriceText)

    localStorage.setItem("total-price", JSON.stringify(totalPrice))

    const mainSection = document.querySelector(".main-section");
    if (mainSection) {
        mainSection.querySelector(".empty-cart-text").classList.add("hidden-empty-cart");
        mainSection.appendChild(fragment);
        mainSection.classList.add("justify-top")
    }

    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.add('loader-hidden');
}

renderCart();

cartEventHandler();