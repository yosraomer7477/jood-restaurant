console.log("✓ script.js شغّال");

// ===== إظهار العناصر أثناء التمرير =====
const fadeElements = document.querySelectorAll('.fade-in, .slide-up');

function revealOnScroll() {
  fadeElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== تأثير نبض الأزرار =====
const buttons = document.querySelectorAll('.hero-btn, .customer-btn, .menu-btn');

buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.classList.add('pulse');
    setTimeout(() => btn.classList.remove('pulse'), 800);
  });
});

// ===== تأثير Zoom لصورة البرغر =====
// 👇 غيرت الاسم هنا فقط
const zoomBurgerImg = document.querySelector('.hero-image img');

function zoomBurger() {
  if (!zoomBurgerImg) return;
  const top = zoomBurgerImg.getBoundingClientRect().top;
  if (top < window.innerHeight - 150) {
    zoomBurgerImg.classList.add('zoom-in');
  }
}

window.addEventListener('scroll', zoomBurger);
window.addEventListener('load', zoomBurger);

// ===== Tabs في قسم من نحن =====
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContent = document.querySelectorAll(".tab-box");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    tabButtons.forEach(btn => btn.classList.remove("active"));
    tabContent.forEach(box => box.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});

// ===== تغيير صور البرغر داخل الدائرة =====
// 👇 هذا المتغير الآن منفصل ومافي تعارض
const burgerSlideImg = document.querySelector('.burger-slide');

const burgerPhotos = [
  "images/purger1.jpeg",
  "images/purger2.jpeg",
  "images/purger3.jpeg",
  "images/purger4.jpeg",
  "images/purger5.jpeg",
  "images/purger6.jpeg"
];

let index = 0;

function changeBurgerPhoto() {
  burgerSlideImg.classList.add("fade-out");

  setTimeout(() => {
    index = (index + 1) % burgerPhotos.length;
    burgerSlideImg.src = burgerPhotos[index];
    burgerSlideImg.classList.remove("fade-out");
  }, 500);
}

setInterval(changeBurgerPhoto, 3000);