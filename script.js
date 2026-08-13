const imgSlider = document.querySelector('.img-slider');
const items = document.querySelectorAll('.item');
const imgItems = document.querySelectorAll('.img-item');
const infoItems = document.querySelectorAll('.info-item');

const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

let colors = ['#3674be','#d26181','#ceb13d','#c6414c','#171f2b','#50aa61']
let indexSlider = 0;
let index = 0;

const slider = () => {
    imgSlider.style.transform = `rotate(${indexSlider * 60}deg)`;

    items.forEach(item => {
        item.style.transform = `rotate(${indexSlider * -60}deg)`;
    });

    document.querySelector('.img-item.active').classList.remove('active');
    imgItems[index].classList.add('active');

    document.querySelector('.info-item.active').classList.remove('active');
    infoItems[index].classList.add('active');

    document.body.style.background = colors[index]
}

nextBtn.addEventListener('click', () => {
    indexSlider++;
    index++;
    if(index > imgItems.length - 1)
    {
        index = 0;
    }

    slider();
});

prevBtn.addEventListener('click', () => {
    indexSlider--;
    index--;
    if(index < 0)
    {
        index = imgItems.length-1;
    }

    slider();
});

// Interactive Color Swatch Navigation
document.querySelectorAll('.colors').forEach(colorContainer => {
    const swatches = colorContainer.querySelectorAll('span');
    swatches.forEach((swatch, targetIdx) => {
        swatch.addEventListener('click', (e) => {
            e.stopPropagation();
            if (index !== targetIdx) {
                // Calculate shortest rotation step
                let diff = targetIdx - index;
                indexSlider += diff;
                index = targetIdx;
                slider();
            }
        });
    });
});

// Touch Swipe Gesture Support for Mobile Devices
let touchStartX = 0;
let touchStartY = 0;
let touchEndX = 0;
let touchEndY = 0;

const carouselEl = document.querySelector('.carousel');

carouselEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

carouselEl.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

const handleSwipe = () => {
    const swipeThreshold = 35;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    // Ensure horizontal swipe is dominant over vertical scroll
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > swipeThreshold) {
        if (diffX < 0) {
            // Swipe Left -> Next item
            nextBtn.click();
        } else {
            // Swipe Right -> Prev item
            prevBtn.click();
        }
    }
};