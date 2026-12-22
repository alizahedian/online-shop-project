import getProducts from "./getProducts.js";
import { observer as oldObserver } from "./products.js";


export default function productsEventHandler() {
    document.addEventListener("click", (e) => {
        if (e.target.closest(".category-card")) {
            oldObserver.disconnect();
            const loader = document.getElementById('page-loader');
            loader.classList.remove('loader-hidden');

            let dataIsLoading = false;

            const category = e.target.closest(".category-card");
            const categoryTitle = category.querySelector(".category-title").textContent;
            const productsSection = document.querySelector(".products-section");
            productsSection.innerHTML = "";

            const productsSentinel = document.querySelector("#sentinel");
            const sentinelText = document.querySelector(".sentinel-text");
            sentinelText.classList.remove("done-sentinel-text");
            sentinelText.textContent = "Loading ...";



            const response = async function () {
                return await getProducts(categoryTitle, category.id, true);
            }

            response().then(products => {
                if (products == 400 || products == 404 || products == 401 || products == 403) {
                    const productsSectionTitle = document.createElement("h2");
                    productsSectionTitle.classList.add("products-section-title");
                    productsSectionTitle.textContent = `FAILED TO FETCH!`;
                    productsSection.appendChild(productsSectionTitle);

                    let errnum;

                    switch (products) {
                        case 400:
                            errnum = "400 | Bad request"
                            break;

                        case 401:
                            errnum = "401 | Unauthorized"
                            break;

                        case 403:
                            errnum = "403 | Forebidden"
                            break;

                        case 404:
                            errnum = "400 | Not found"
                            break;

                        default:
                            break;
                    }

                    const errText = document.createElement("h2");
                    errText.classList.add("error-text");
                    errText.textContent = errnum;

                    productsSection.appendChild(errText)

                    const loader = document.getElementById('page-loader');
                    loader.classList.add('loader-hidden');
                    return
                }

                if (products.length == 0) {
                    const productsSectionTitle = document.createElement("h2");
                    productsSectionTitle.classList.add("products-section-title");
                    productsSectionTitle.textContent = categoryTitle;

                    const errText = document.createElement("h2");
                    errText.classList.add("error-text");
                    errText.textContent = `No ${categoryTitle} was found!`;

                    productsSection.appendChild(productsSectionTitle)
                    productsSection.appendChild(errText)

                    const loader = document.getElementById('page-loader');
                    loader.classList.add('loader-hidden');
                    return
                }

                const productsFragment = document.createDocumentFragment();

                const productsSectionTitle = document.createElement("h2");
                productsSectionTitle.classList.add("products-section-title");
                productsSectionTitle.textContent = categoryTitle;
                productsSection.appendChild(productsSectionTitle);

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
                    productsFragment.appendChild(productLink);
                })

                productsSection.appendChild(productsSectionTitle)

                productsSection.appendChild(productsFragment);

                const observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            if (dataIsLoading) return
                            dataIsLoading = true;
                            const nextLevelProducts = async function () {
                                const res = await getProducts(categoryTitle, category.id);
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

                observer.observe(productsSentinel);
                if (products.length < 10) {
                    observer.disconnect();
                }

                loader.classList.add('loader-hidden');
            })
        }
    })

    document.addEventListener("contextmenu", (e) => {
        if (e.target.closest(".category-card")) {
            e.preventDefault();
        }
    })
}