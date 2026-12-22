import slideMenu from "../slideMenu.js";
import fetchMethod from "../src/ipFiles/fetchMethod.js";
import getProducts from "./getProducts.js";
import productsEventHandler from "./productsEventHandler.js";
export let observer;

const response = await fetchMethod("productCategory", "GET");
const productsCategories = response.data.data;
const resStatus = response.status;

slideMenu()

if (resStatus == 200) {
    const fragment = document.createDocumentFragment();
    const mainSection = document.querySelector(".main-section")
    const categoryContainer = document.createElement("section");
    categoryContainer.classList.add("category-container");

    productsCategories.forEach(element => {
        const categoryCard = document.createElement("section");
        categoryCard.classList.add("category-card");
        categoryCard.id = element.id;

        const categoryImage = document.createElement("img");
        categoryImage.src = element.image;
        categoryImage.alt = element.title;
        categoryImage.classList.add("category-image");

        const categoryImageContainer = document.createElement("section");
        categoryImageContainer.classList.add("category-image-container");
        categoryImageContainer.appendChild(categoryImage)

        categoryCard.appendChild(categoryImageContainer);

        const categoryTitle = document.createElement("h3");
        categoryTitle.textContent = element.title;
        categoryTitle.classList.add("category-title");
        categoryCard.appendChild(categoryTitle);

        fragment.appendChild(categoryCard);
    });

    categoryContainer.appendChild(fragment);
    mainSection.appendChild(categoryContainer);

    const allProducts = await getProducts("", 0);

    const productsFragment = document.createDocumentFragment();

    const productsSection = document.createElement("section");
    productsSection.classList.add("products-section");

    const productsSectionTitle = document.createElement("h2");
    productsSectionTitle.classList.add("products-section-title");
    productsSectionTitle.textContent = "All products"
    productsSection.appendChild(productsSectionTitle);

    allProducts.forEach(element => {
        const productLink = document.createElement("a");
        productLink.href = `../product/?productId=${element.id}`

        const productCard = document.createElement("section");
        productCard.classList.add("product-card");
        productLink.appendChild(productCard)

        const productImage = document.createElement("img");
        productImage.src = element.image;
        productImage.alt = element.title;
        productImage.classList.add("product-image");

        const productImageContainer = document.createElement("section");
        productImageContainer.classList.add("product-image-container");
        productImageContainer.appendChild(productImage)

        productCard.appendChild(productImageContainer);

        const productTitle = document.createElement("h3");
        productTitle.textContent = element.title;
        productTitle.classList.add("product-title");
        productCard.appendChild(productTitle);

        productLink.appendChild(productCard);
        productsFragment.appendChild(productLink);
    })

    productsSection.appendChild(productsFragment);
    mainSection.appendChild(productsSection);

    const sentinel = document.createElement("section");
    sentinel.id = "sentinel";

    const sentinelText = document.createElement("h2");
    sentinelText.classList.add("sentinel-text");
    sentinelText.textContent = "Loading ..."

    sentinel.appendChild(sentinelText);

    mainSection.appendChild(sentinel);

    const productsSentinel = document.querySelector("#sentinel");

    let dataIsLoading = false;

    observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (dataIsLoading) return
                dataIsLoading = true;
                const nextLevelProducts = async function () {
                    const res = await getProducts("");
                    return res;
                }
                const sentinelText = document.querySelector(".sentinel-text");
                sentinelText.classList.add("show-sentinel-text");
                nextLevelProducts().then(products => {

                    if (products.length < 10) {
                        observer.disconnect();
                        sentinelText.textContent = "All the data was loaded!";
                        sentinelText.classList.add("done-sentinel-text");
                    }

                    const loadingProductsFragment = document.createDocumentFragment();

                    products.forEach(element => {
                        const productLink = document.createElement("a");
                        productLink.href = `../product/?productId=${element.id}`

                        const productCard = document.createElement("section");
                        productCard.classList.add("product-card");
                        productLink.appendChild(productCard)

                        const productImage = document.createElement("img");
                        productImage.src = element.image;
                        productImage.alt = element.title;
                        productImage.classList.add("product-image");

                        const productImageContainer = document.createElement("section");
                        productImageContainer.classList.add("product-image-container");
                        productImageContainer.appendChild(productImage)

                        productCard.appendChild(productImageContainer);

                        const productTitle = document.createElement("h3");
                        productTitle.textContent = element.title;
                        productTitle.classList.add("product-title");
                        productCard.appendChild(productTitle);

                        productLink.appendChild(productCard);
                        loadingProductsFragment.appendChild(productLink);
                    })

                    productsSection.appendChild(loadingProductsFragment);

                    dataIsLoading = false;
                    sentinelText.classList.remove("show-sentinel-text");
                })
            }
        });
    });

    observer.observe(productsSentinel)

    productsEventHandler();

    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}