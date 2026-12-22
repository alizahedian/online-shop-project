import slideMenu from "../slideMenu.js";
import fetchMethod from "../src/ipFiles/fetchMethod.js";
import productEventHandler from "./productEventHandler.js";

const params = new URLSearchParams(window.location.search);
const productId = params.get('productId');

productEventHandler();

slideMenu()

const response = await fetchMethod(`product/${productId}`, "GET");
const mainSection = document.querySelector(".main-section")

if (response.status != 200) {
    let errorTitle;
    let errorText;

    switch (response.status) {
        case 404:
            errorTitle = "404 | NOT FOUND"
            errorText = "The page you are looking for may be missing or removed!"
            break;

        case 401:
            errorTitle = "401 | UNAUTHORIZED"
            errorText = "Please contact us!"
            break;

        case 403:
            errorTitle = "403 | FORBIDDEN"
            errorText = "You are not allowed to visit our website!"
            break;

        case 400:
            errorTitle = "400 | BAD REQUEST"
            errorText = "Please check the URL!"
            break;

        default:
            break;
    }

    const errorSection = document.createElement("section");
    errorSection.classList.add("error-section")

    const errTitle = document.createElement("h3");
    errTitle.classList.add("error-title");
    errTitle.textContent = errorTitle;
    errorSection.appendChild(errTitle)

    const errText = document.createElement("p");
    errText.classList.add("error-text");
    errText.textContent = errorText;
    errorSection.appendChild(errText);

    mainSection.appendChild(errorSection)

    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}

if (response.status == 200) {
    const product = response.data.data[0];

    const productImageContainer = document.createElement("section");
    productImageContainer.classList.add("product-image-container");

    const productImage = document.createElement("img");
    productImage.classList.add("product-image");
    productImage.src = product.image;

    productImageContainer.appendChild(productImage)
    mainSection.appendChild(productImageContainer)

    const detailsContainer = document.createElement("section")
    detailsContainer.classList.add("details-container")

    const productTitle = document.createElement("h2")
    productTitle.classList.add("product-title")
    productTitle.textContent = product.title
    detailsContainer.appendChild(productTitle)

    const productCategory = document.createElement("h4")
    productCategory.classList.add("product-category")
    productCategory.textContent = `category: ${product.category.title}`
    detailsContainer.appendChild(productCategory)

    const addedDate = new Date(product.addDate)
    const date = document.createElement("p")
    date.classList.add("added-date")
    date.textContent = `this product was added to the site at: ${addedDate.getFullYear()}/${addedDate.getDate()}/${addedDate.getMonth() + 1}`
    detailsContainer.appendChild(date)

    const productPrice = document.createElement("p")
    productPrice.classList.add("product-price")
    productPrice.textContent = `${product.price} $`
    detailsContainer.appendChild(productPrice)

    const productDescription = document.createElement("p")
    productDescription.classList.add("product-description")
    productDescription.textContent = product.description
    detailsContainer.appendChild(productDescription)

    const colorContainer = document.createElement("section")
    colorContainer.classList.add("color-container")

    const colorText = document.createElement("p")
    colorText.classList.add("color-text")
    colorText.textContent = "Please select color"
    colorContainer.appendChild(colorText)

    product.colors.forEach(element => {
        const color = document.createElement("section");
        color.classList.add("color");
        color.style.backgroundColor = `#${element.hexValue}`;
        color.id = element.id;

        const tick = document.createElement("p");
        tick.classList.add("color-tick");
        tick.innerHTML = "&#10004";
        color.appendChild(tick);

        colorContainer.appendChild(color)
    });

    detailsContainer.appendChild(colorContainer)

    const sizeContainer = document.createElement("section")
    sizeContainer.classList.add("size-container")

    const sizeText = document.createElement("p")
    sizeText.classList.add("size-text")
    sizeText.textContent = "Please select size"
    sizeContainer.appendChild(sizeText)

    product.sizes.forEach(element => {
        const size = document.createElement("section");
        size.classList.add("size");
        size.textContent = element.title;

        sizeContainer.appendChild(size)
    });

    detailsContainer.appendChild(sizeContainer)

    const buttonContainer = document.createElement("section");
    buttonContainer.classList.add("button-container");

    const addToCartButton = document.createElement("button");
    addToCartButton.classList.add("add-to-cart-button");
    addToCartButton.classList.add("button");
    addToCartButton.textContent = "Add to cart";

    buttonContainer.appendChild(addToCartButton);
    detailsContainer.appendChild(buttonContainer);

    const viewersCount = document.createElement("p")
    viewersCount.classList.add("viewers-count")
    viewersCount.textContent = `This product was visited by ${product.visitCount} people`

    detailsContainer.appendChild(viewersCount)
    mainSection.appendChild(detailsContainer)

    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}