document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.projects-slider');
    const prevBtn = document.querySelector('.slider-btn-prev');
    const nextBtn = document.querySelector('.slider-btn-next');
    const dotsContainer = document.querySelector('.slider-dots');

    let currentSlide = 0;
    let totalSlides;
    let isMobile = window.innerWidth <= 480;
    let itemsPerView = isMobile ? 1 : 3;

    // A simple way to handle resize is to reload the page.
    // This is not ideal, but it's the safest way to re-initialize the slider with the correct logic.
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            window.location.reload();
        }, 250);
    });

    if (isMobile) {
        // On mobile, each project card is a slide
        const projectCards = Array.from(document.querySelectorAll('.projects-slider .project-card'));
        totalSlides = projectCards.length;

        // Re-structure the slider: each card becomes a slide
        const newSliderContent = document.createDocumentFragment();
        projectCards.forEach(card => {
            const slide = document.createElement('div');
            slide.className = 'slide';
            slide.appendChild(card);
            newSliderContent.appendChild(slide);
        });

        slider.innerHTML = '';
        slider.appendChild(newSliderContent);
        slider.style.width = `${totalSlides * 100}%`;
        
        const slides = document.querySelectorAll('.slide');
        slides.forEach(s => {
            s.style.width = `${100 / totalSlides}%`;
            s.style.flexShrink = '0';
        });

    } else {
        // On desktop, each .slide with 3 projects is a slide
        totalSlides = document.querySelectorAll('.slide').length;
    }

    // --- Common Slider Logic ---

    // Create dots
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'slider-dot';
        if (i === 0) {
            dot.classList.add('active');
        }
        dot.setAttribute('data-index', i);
        dotsContainer.appendChild(dot);
    }
    const dots = document.querySelectorAll('.slider-dot');

    function updateSlider() {
        let offset;
        if (isMobile) {
             offset = -currentSlide * (100 / totalSlides);
        } else {
             offset = -currentSlide * (100 / totalSlides);
        }
        slider.style.transform = `translateX(${offset}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
        
        if (!isMobile) {
            const slides = document.querySelectorAll('.slide');
            slides.forEach((slide, i) => {
                slide.classList.remove('active', 'off-screen');
                if (i === currentSlide) {
                    slide.classList.add('active');
                } else if (Math.abs(i - currentSlide) > 1) {
                     slide.classList.add('off-screen');
                }
            });
        }
    }

    function goToNextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }

    function goToPrevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    }

    // Event Listeners
    nextBtn.addEventListener('click', goToNextSlide);
    prevBtn.addEventListener('click', goToPrevSlide);

    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            currentSlide = parseInt(this.getAttribute('data-index'));
            updateSlider();
        });
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowRight') {
            goToNextSlide();
        } else if (event.key === 'ArrowLeft') {
            goToPrevSlide();
        }
    });

    updateSlider();
});
