import slideMenu from "../slideMenu.js";
import fetchMethod from "../src/ipFiles/fetchMethod.js";

slideMenu()

let response = await fetchMethod("blog", "GET")
const data = response.data.data;
const status = response.status;
if (status != 200) {
    const loader = document.getElementById('page-loader');
    loader.querySelector(".loader-spinner").style.display = "none";
    loader.querySelector(".loader-text").innerHTML = `Failed to fetch! &#x1F494`
}
console.log(data);

if (status == 200) {
    let mainSection = document.getElementsByClassName("main-section")[0]
    const fragment = document.createDocumentFragment();

    data.forEach((item, index) => {
        if (index == 0) {
            mainSection.innerHTML = "";
        }

        const newSection = document.createElement("section");
        newSection.classList.add("news-handler");

        const newLink = document.createElement("a");
        newLink.href = `../news/?id=${item.id}`
        newLink.classList.add("news-link");

        const imageContainer = document.createElement("section");
        imageContainer.classList.add("image-container");

        const newspic = document.createElement("img");
        newspic.src = item.image;
        newspic.alt = item.title;
        newspic.classList.add("news-pic");
        imageContainer.appendChild(newspic)
        newLink.appendChild(imageContainer);

        const newsTitle = document.createElement("h3");
        newsTitle.classList.add("news-title");
        newsTitle.textContent = item.title;
        newLink.appendChild(newsTitle);

        const newsSubTitle = document.createElement("p");
        newsSubTitle.classList.add("news-subtitle");
        newsSubTitle.textContent = item.subTitle;
        newLink.appendChild(newsSubTitle);

        newSection.appendChild(newLink)
        fragment.appendChild(newSection)
    });

    mainSection.appendChild(fragment);

    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}