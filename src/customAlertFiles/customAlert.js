function isDarkMode() {
    return document.documentElement.classList.contains("dark");
}

const alertStyles = `
    @import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css");
    
    .slit-in-vertical {
        -webkit-animation: slit-in-vertical 0.45s ease-out both;
        animation: slit-in-vertical 0.45s ease-out both;
    }
    @-webkit-keyframes slit-in-vertical {
        0% { -webkit-transform: translateZ(-800px) rotateY(90deg); transform: translateZ(-800px) rotateY(90deg); opacity: 0; }
        54% { -webkit-transform: translateZ(-160px) rotateY(87deg); transform: translateZ(-160px) rotateY(87deg); opacity: 1; }
        100% { -webkit-transform: translateZ(0) rotateY(0); transform: translateZ(0) rotateY(0); }
    }
    @keyframes slit-in-vertical {
        0% { -webkit-transform: translateZ(-800px) rotateY(90deg); transform: translateZ(-800px) rotateY(90deg); opacity: 0; }
        54% { -webkit-transform: translateZ(-160px) rotateY(87deg); transform: translateZ(-160px) rotateY(87deg); opacity: 1; }
        100% { -webkit-transform: translateZ(0) rotateY(0); transform: translateZ(0) rotateY(0); }
    }

    #dialogoverlay {
        display: none;
        opacity: 0.5;
        position: fixed;
        top: 0px;
        left: 0px;
        background: #000;
        width: 100%;
        z-index: 9998;
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        transition: opacity 0.3s;
    }

    #dialogbox {
        display: none;
        position: fixed;
        background: #ffffff;
        border-radius: 8px; 
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        transition: background-color 0.3s, border-color 0.3s, box-shadow 0.3s;
        width: 90%;
        max-width: 450px;
        z-index: 9999;
        top: 15vh;
        left: 0;
        right: 0;
        margin: auto;
        border: 1px solid #e0e0e0;
        font-family: Verdana, Geneva, Tahoma, sans-serif;
    }

    #dialogbox > div { background: transparent; margin: 0; }

    #dialogbox > div > #dialogboxhead { 
        background: #f8f9fa; 
        border-bottom: 1px solid #e0e0e0;
        font-size: 18px; 
        padding: 15px 20px; 
        color: #333; 
        font-weight: bold;
        border-radius: 8px 8px 0 0;
        transition: background-color 0.3s, color 0.3s;
    }

    #dialogbox > div > #dialogboxbody { 
        background: #ffffff; 
        padding: 20px; 
        color: #444; 
        line-height: 1.5;
        transition: background-color 0.3s, color 0.3s;
    }

    #dialogbox > div > #dialogboxfoot { 
        background: #f8f9fa; 
        padding: 15px 20px; 
        text-align: right; 
        border-radius: 0 0 8px 8px;
        border-top: 1px solid #e0e0e0;
        transition: background-color 0.3s, border-color 0.3s;
    }

    .pure-material-button-contained {
        position: relative;
        display: inline-block;
        box-sizing: border-box;
        border: none;
        border-radius: 4px;
        padding: 0 16px;
        min-width: 64px;
        height: 36px;
        vertical-align: middle;
        text-align: center;
        text-transform: uppercase;
        color: #fff;
        background-color: rgb(0, 77, 70);
        box-shadow: 0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12);
        font-family: "Roboto", "Segoe UI", system-ui, sans-serif;
        font-size: 14px;
        font-weight: 500;
        line-height: 36px;
        overflow: hidden;
        outline: none;
        cursor: pointer;
        transition: box-shadow 0.2s, background-color 0.2s;
    }

    .pure-material-button-contained:hover,
    .pure-material-button-contained:focus {
        box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.2), 0 4px 5px 0 rgba(0, 0, 0, 0.14), 0 1px 10px 0 rgba(0, 0, 0, 0.12);
        background-color: rgb(0, 95, 86);
    }

    /* --- استایل‌های حالت تاریک --- */
    #dialogbox.dark {
        background: rgb(0, 47, 43);
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
    }

    #dialogbox.dark > div > #dialogboxhead { 
        background: rgb(0, 77, 70); 
        color: #FFF; 
        border-bottom: none;
    }

    #dialogbox.dark > div > #dialogboxbody { 
        background: rgb(0, 47, 43); 
        color: #FFF; 
    }

    #dialogbox.dark > div > #dialogboxfoot { 
        background: rgb(0, 47, 43); 
        border-top: none;
    }
    
    #dialogbox.dark .pure-material-button-contained {
        background-color: rgb(0, 120, 110);
    }
    
    #dialogbox.dark .pure-material-button-contained:hover,
    #dialogbox.dark .pure-material-button-contained:focus {
        background-color: rgb(0, 140, 130);
    }
`;

function initializeAlert() {
    if (document.getElementById('custom-alert-host')) return;

    const host = document.createElement('div');
    host.id = 'custom-alert-host';
    document.body.appendChild(host);

    const shadow = host.attachShadow({ mode: 'open' });

    const styleTag = document.createElement('style');
    styleTag.textContent = alertStyles;
    shadow.appendChild(styleTag);

    const overlay = document.createElement("div");
    overlay.id = "dialogoverlay";

    const box = document.createElement("div");
    box.id = "dialogbox";
    box.className = "slit-in-vertical";

    const innerContainer = document.createElement("div");
    
    const head = document.createElement("div");
    head.id = "dialogboxhead";

    const body = document.createElement("div");
    body.id = "dialogboxbody";

    const foot = document.createElement("div");
    foot.id = "dialogboxfoot";

    const okButton = document.createElement("button");
    okButton.className = "pure-material-button-contained active";
    okButton.textContent = "OK";

    foot.appendChild(okButton);
    innerContainer.appendChild(head);
    innerContainer.appendChild(body);
    innerContainer.appendChild(foot);
    box.appendChild(innerContainer);
    shadow.appendChild(overlay);
    shadow.appendChild(box);

    okButton.addEventListener("click", () => {
        overlay.style.display = "none";
        box.style.display = "none";
    });
}

function renderAlert(message, title) {
    initializeAlert();
    
    const shadowRoot = document.getElementById('custom-alert-host').shadowRoot;
    const overlay = shadowRoot.getElementById('dialogoverlay');
    const box = shadowRoot.getElementById('dialogbox');
    const head = shadowRoot.getElementById('dialogboxhead');
    const body = shadowRoot.getElementById('dialogboxbody');

    // بررسی و اضافه کردن کلاس dark مستقیماً روی باکس
    if (isDarkMode()) {
        box.classList.add('dark');
    } else {
        box.classList.remove('dark');
    }

    overlay.style.height = window.innerHeight + "px";
    overlay.style.display = "block";
    box.style.display = "block";

    if (title) {
        head.innerHTML = `<i class="fa fa-exclamation-circle" aria-hidden="true"></i> &nbsp;${title}`;
        head.style.display = "block";
    } else {
        head.style.display = "none";
    }

    body.innerHTML = message;
}

export function showAlertWithHeading(message, title) {
    renderAlert(message, title);
}

export function showAlertWithoutHeading(message) {
    renderAlert(message, null);
}