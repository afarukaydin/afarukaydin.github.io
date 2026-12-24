// Bölümler ekrana girdikçe yavaşça belirsin
document.querySelectorAll("section, .kart").forEach(function (el) {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

var gozlemci = new IntersectionObserver(function (girdiler) {
  girdiler.forEach(function (girdi) {
    if (girdi.isIntersecting) {
      girdi.target.style.opacity = "1";
      girdi.target.style.transform = "translateY(0)";
      gozlemci.unobserve(girdi.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll("section, .kart").forEach(function (el) {
  gozlemci.observe(el);
});

// "Yukarı çık" butonu
var buton = document.createElement("button");
buton.textContent = "↑";
buton.title = "Yukarı çık";
buton.style.cssText =
  "position:fixed;right:24px;bottom:24px;width:48px;height:48px;" +
  "border:none;border-radius:50%;background:#38bdf8;color:#0f172a;" +
  "font-size:22px;cursor:pointer;display:none;z-index:20;";
document.body.appendChild(buton);

window.addEventListener("scroll", function () {
  buton.style.display = window.scrollY > 400 ? "block" : "none";
});

buton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Alt kısımdaki yılı otomatik güncelle
var altBilgi = document.querySelector("footer");
if (altBilgi) {
  altBilgi.textContent = "© " + new Date().getFullYear() + " Ahmet Faruk Aydın";
}
