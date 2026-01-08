// Mobile Slider JavaScript
const sliderWrapper = document.querySelector('.slider-wrapper');
const slides = document.querySelectorAll('.slider-slide');
const dotsContainer = document.querySelector('.slider-dots');
const currentSlideSpan = document.querySelector('.current-slide');
const totalSlidesSpan = document.querySelector('.total-slides');

let currentIndex = 0;
let startX = 0;
let currentX = 0;
let isDragging = false;

// Set total slides
totalSlidesSpan.textContent = slides.length;

// Create dots
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('slider-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.slider-dot');

function updateSlider() {
    sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    currentSlideSpan.textContent = currentIndex + 1;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
}

// Touch/swipe functionality
sliderWrapper.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
    sliderWrapper.style.transition = 'none';
});

sliderWrapper.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    currentX = e.touches[0].clientX;
    const diff = currentX - startX;
    const offset = (-currentIndex * 100) + (diff / sliderWrapper.offsetWidth * 100);
    sliderWrapper.style.transform = `translateX(${offset}%)`;
});

sliderWrapper.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    sliderWrapper.style.transition = 'transform 0.3s ease-in-out';
    
    const diff = currentX - startX;
    const threshold = sliderWrapper.offsetWidth * 0.2;
    
    if (diff > threshold) {
        prevSlide();
    } else if (diff < -threshold) {
        nextSlide();
    } else {
        updateSlider();
    }
});

// Mouse drag functionality (optional, for testing on desktop)
sliderWrapper.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    isDragging = true;
    sliderWrapper.style.transition = 'none';
    sliderWrapper.style.cursor = 'grabbing';
});

sliderWrapper.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    currentX = e.clientX;
    const diff = currentX - startX;
    const offset = (-currentIndex * 100) + (diff / sliderWrapper.offsetWidth * 100);
    sliderWrapper.style.transform = `translateX(${offset}%)`;
});

sliderWrapper.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    sliderWrapper.style.transition = 'transform 0.3s ease-in-out';
    sliderWrapper.style.cursor = 'grab';
    
    const diff = currentX - startX;
    const threshold = sliderWrapper.offsetWidth * 0.2;
    
    if (diff > threshold) {
        prevSlide();
    } else if (diff < -threshold) {
        nextSlide();
    } else {
        updateSlider();
    }
});

sliderWrapper.addEventListener('mouseleave', () => {
    if (isDragging) {
        isDragging = false;
        sliderWrapper.style.transition = 'transform 0.3s ease-in-out';
        sliderWrapper.style.cursor = 'grab';
        updateSlider();
    }
});