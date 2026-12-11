// ハンバーガーメニュー
const menuSp = document.getElementById("menu-sp");
const navSp = document.getElementById("nav-sp");

menuSp.addEventListener("click", function () {
  navSp.classList.toggle("is-open");
});

const close = document.getElementById("close");

close.addEventListener("click", function () {
  navSp.classList.toggle("is-open");
});

// お問い合わせフォーム送信なし
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });
}