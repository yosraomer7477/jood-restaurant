/* ===========================
   1) نظام التبويبات (Tabs)
=========================== */

const tabs = document.querySelectorAll(".tab");
const boxes = document.querySelectorAll(".content-box");

tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
        
        // إزالة active من كل التابات
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        // إظهار البوكس المختار فقط
        boxes.forEach(b => b.classList.remove("show"));
        boxes[index].classList.add("show");
    });
});

// عرض أول تبويب عند التشغيل
if (tabs.length > 0) tabs[0].click();

/* ===========================
   2) زر الرجوع للأعلى
=========================== */
const upBtn = document.createElement("button");
upBtn.innerHTML = "▲";
upBtn.style.cssText = `
    position: fixed;
    bottom: 25px;
    left: 25px;
    padding: 10px 14px;
    background: #d4a63d;
    color: #7b0f19;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 20px;
    display: none;
    z-index: 999;
`;
document.body.appendChild(upBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) upBtn.style.display = "block";
    else upBtn.style.display = "none";
});

upBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

/* ===========================
   3) سلايدر الأيقونات
=========================== */
const slider = document.querySelector(".icon-row");
const leftBtn = document.querySelector(".slide-left");
const rightBtn = document.querySelector(".slide-right");

if (slider) {
    rightBtn.addEventListener("click", () => {
        slider.scrollBy({ left: 200, behavior: "smooth" });
    });
    leftBtn.addEventListener("click", () => {
        slider.scrollBy({ left: -200, behavior: "smooth" });
    });
}

/* ===========================
   4) زر تغيير اللغة
=========================== */

const langBtnAr = document.querySelector("#lang-ar");
const langBtnEn = document.querySelector("#lang-en");

if (langBtnAr && langBtnEn) {
    
    langBtnAr.addEventListener("click", () => setLanguage("ar"));
    langBtnEn.addEventListener("click", () => setLanguage("en"));
}

function setLanguage(lang) {
    document.querySelectorAll("[data-ar]").forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });

    document.body.dir = lang === "ar" ? "rtl" : "ltr";
}

/* ===========================
   5) أنيميشن ظهور العناصر
=========================== */

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ===========================
   6) حركة معرض الصور (Zoom)
=========================== */

document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.06)";
    });
    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
    });
});
function setLang(lang) {
    let arButton = document.getElementById("arBtn");
    let enButton = document.getElementById("enBtn");

    if (lang === "ar") {
        document.documentElement.dir = "rtl";
        arButton.classList.add("active");
        enButton.classList.remove("active");

        document.querySelectorAll("[data-ar]").forEach(el => {
            el.textContent = el.getAttribute("data-ar");
        });

    } else {
        document.documentElement.dir = "ltr";
        enButton.classList.add("active");
        arButton.classList.remove("active");

        document.querySelectorAll("[data-en]").forEach(el => {
            el.textContent = el.getAttribute("data-en");
        });
    }
}

// تبويب رسالتنا/قيمنا/رؤيتنا/قصتنا
function showTab(tabID) {
    document.querySelectorAll(".tab-box").forEach(box => box.classList.remove("active"));
    document.getElementById(tabID).classList.add("active");
}