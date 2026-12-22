import fetchMethod from "../src/ipFiles/fetchMethod.js";

let pageIndex = 0;

export default async function getProducts(url = "", id, categorychanged = false) {
    let newURL;
    if(categorychanged){
        pageIndex = 0;
    }

    if (url === "") {
        const query = new URLSearchParams({
            pageIndex: pageIndex,
            pageSize: 10
        }).toString();
        newURL = `product?${query}`;
    } else {
        const query = new URLSearchParams({
            pageIndex: pageIndex,
            pageSize: 10
        }).toString();
        newURL = `product/cat/${id}?${query}`;
    }

    pageIndex++;

    const response = await fetchMethod(newURL, "GET");

    const products = response.data?.data;
    const resStatus = response.status;

    if (resStatus == 200) {
        return products;
    }

    if (resStatus != 200) {
        return resStatus;
    };
}