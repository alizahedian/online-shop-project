import fetchMethod from "./src/ipFiles/fetchMethod.js";

export default async function initSlider() {
    const sliderWrapper = document.getElementById("slider-wrapper");
    const sliderContainer = document.getElementById("hero-slider");

    try {
        const response = await fetchMethod("slider", "GET");

        if (response.status !== 200 || !response.data || !response.data.data) return;

        const slidesData = response.data.data;

        slidesData.forEach((slide, index) => {
            const slideElement = document.createElement("a");
            slideElement.href = slide.link;
            slideElement.className = "slide";
            slideElement.target = "_blank";

            slideElement.innerHTML = `
                <img src="${slide.image}" alt="${slide.title}" loading="${index === 0 ? 'eager' : 'lazy'}">
                <div class="slide-content">
                    <h2 class="slide-title">${slide.title}</h2>
                    <p class="slide-subtitle">${slide.subTitle}</p>
                </div>
            `;

            sliderContainer.appendChild(slideElement);
        });

        createNavigation(sliderWrapper, slidesData.length);

        setupSliderLogic(sliderWrapper, sliderContainer, slidesData.length);


        const loader = document.getElementById('page-loader');
        loader.classList.add('loader-hidden');

    } catch (error) {
        console.error("خطا در بارگذاری اسلایدر:", error);
    }
}

function createNavigation(wrapper, totalSlides) {
    const prevBtn = document.createElement("button");
    prevBtn.className = "slider-btn prev-btn";
    prevBtn.innerHTML = "&#10094;";

    const nextBtn = document.createElement("button");
    nextBtn.className = "slider-btn next-btn";
    nextBtn.innerHTML = "&#10095;";

    const dotsContainer = document.createElement("div");
    dotsContainer.className = "slider-dots";

    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement("div");
        dot.className = `dot ${i === 0 ? 'active' : ''}`;
        dot.dataset.index = i;
        dotsContainer.appendChild(dot);
    }

    wrapper.appendChild(prevBtn);
    wrapper.appendChild(nextBtn);
    wrapper.appendChild(dotsContainer);
}

function setupSliderLogic(wrapper, container, totalSlides) {
    const dots = wrapper.querySelectorAll(".dot");
    const prevBtn = wrapper.querySelector(".prev-btn");
    const nextBtn = wrapper.querySelector(".next-btn");
    let currentIndex = 0;

    const goToSlide = (index) => {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentIndex = index;

        container.scrollTo({
            left: container.clientWidth * currentIndex,
            behavior: "smooth"
        });
        updateDots();
    };

    const updateDots = () => {
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    };

    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            goToSlide(Number(dot.dataset.index));
        });
    });

    container.addEventListener("scroll", () => {
        const scrollIndex = Math.round(container.scrollLeft / container.clientWidth);
        if (scrollIndex !== currentIndex && scrollIndex < totalSlides) {
            currentIndex = scrollIndex;
            updateDots();
        }
    });

    let autoPlayInterval = setInterval(() => {
        goToSlide(currentIndex + 1);
    }, 5000);

    wrapper.addEventListener("mouseenter", () => clearInterval(autoPlayInterval));
    wrapper.addEventListener("mouseleave", () => {
        autoPlayInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000);
    });
}