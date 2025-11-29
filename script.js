// رسالة ترحيب بسيطة
window.addEventListener("load", () => {
  setTimeout(() => {
    alert("مرحباً بك في موقع المقرئين 🌿");
  }, 400);
});

// عناصر
const cards = Array.from(document.querySelectorAll(".card"));
const searchInput = document.getElementById("searchInput");
const countEl = document.getElementById("count");
const modeToggle = document.getElementById("modeToggle");

// تحديث عدد المقرئين
function updateCount() {
  const visible = cards.filter(c => c.style.display !== "none").length;
  countEl.textContent = visible;
}

// البحث
searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  cards.forEach(c => {
    const name = c.dataset.name.toLowerCase();
    c.style.display = name.includes(q) ? "" : "none";
  });
  updateCount();
});

// فتح صفحة القارئ
cards.forEach(c => {
  const link = c.dataset.link;

  c.addEventListener("click", () => {
    window.location.href = link;
  });

  c.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      window.location.href = link;
    }
  });
});

// الوضع الليلي
function setDarkMode(on) {
  document.documentElement.classList.toggle("dark", on);
  modeToggle.textContent = on ? "الوضع النهاري" : "الوضع الليلي";

  try {
    localStorage.setItem("quran_dark", on ? "1" : "0");
  } catch (e) {}
}

try {
  const saved = localStorage.getItem("quran_dark");
  if (saved === "1") setDarkMode(true);
} catch (e) {}

modeToggle.addEventListener("click", () => {
  setDarkMode(!document.documentElement.classList.contains("dark"));
});

// عدد ابتدائي
updateCount();

// ==========================
//      الشريط الجانبي
// ==========================

// عناصر التحكم
const menuBtn = document.getElementById('menuBtn');   // زر ☰
const closeBtn = document.getElementById('closeBtn'); // زر ❌ داخل الشريط
const sidebar = document.getElementById('sidebar');   // الشريط الجانبي

// فتح الشريط عند الضغط على زر ☰
menuBtn.addEventListener('click', () => {
  sidebar.classList.add('show');
});

// إغلاق الشريط عند الضغط على ❌
closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('show');
});

// إغلاق الشريط عند الضغط خارج الشريط
document.addEventListener('click', (e) => {
  if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
    sidebar.classList.remove('show');
  }
});


// ==========================
//      نموذج التواصل
// ==========================
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    message.classList.remove("hidden");
    form.reset();
  });
}
