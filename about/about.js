import slideMenu from "../slideMenu.js";
import fetchMethod from "../src/ipFiles/fetchMethod.js";

slideMenu()

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

let response = await fetchMethod(`content/about-us`, "GET");
const data = response.data.data;
const resStatus = response.status;

if(resStatus == 200){
    
    let mainSection = document.querySelector(".main-section");
    let noDataSection = mainSection.querySelector(".nodata-section");
    mainSection.removeChild(noDataSection);

    let fragment = document.createDocumentFragment();

    let titr = document.createElement("h2");
    titr.classList.add("news-title");
    titr.textContent = data[0].title;
    fragment.appendChild(titr);

    let newsDescription = document.createElement("p");
    newsDescription.classList.add("news-description");
    newsDescription.textContent = data[0].description;
    fragment.appendChild(newsDescription);

    mainSection.appendChild(fragment);

    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}

if(resStatus == 404){
    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}

if(resStatus == 401){
    const mainSection = document.querySelector(".main-section");
    mainSection.classList.add("not-found");

    const heading = mainSection.querySelector(".nodata-heading");
    heading.textContent = "401 | UNAUTHORIZED";

    const text = mainSection.querySelector(".nodata-text");
    text.textContent = "Please contact us!";
    
    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}

if(resStatus == 403){
    const mainSection = document.querySelector(".main-section");
    mainSection.classList.add("not-found");

    const heading = mainSection.querySelector(".nodata-heading");
    heading.textContent = "403 | FORBIDDEN";

    const text = mainSection.querySelector(".nodata-text");
    text.textContent = "You are not allowed to visit our website!";
    
    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}

if(resStatus == 400){
    const mainSection = document.querySelector(".main-section");
    mainSection.classList.add("not-found");

    const heading = mainSection.querySelector(".nodata-heading");
    heading.textContent = "400 | BAD REQUEST";

    const text = mainSection.querySelector(".nodata-text");
    text.textContent = "Please check the URL!";
    
    const loader = document.getElementById('page-loader');
    loader.classList.add('loader-hidden');
}