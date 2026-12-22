import mainIp from "./mainIP.js";

export default async function fetchMethod(params, method, customOptions = {}) {
    const url = mainIp(params);

    const defaultOptions = {
        method: method,
        headers: {
            "Accept": "application/json"
        }
    };

    if (method === "POST" || method === "PUT") {
        defaultOptions.headers["Content-Type"] = "application/json";
    }

    const options = {
        ...defaultOptions,
        ...customOptions,
        headers: {
            ...defaultOptions.headers,
            ...(customOptions.headers || {})
        }
    };

    const response = await fetch(url, options);
    const data = await response.json();

    return {
        data: data,
        status: response.status
    };
}