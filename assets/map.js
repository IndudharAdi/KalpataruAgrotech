// Loads the Google Map only after the visitor taps "Show map".
document.querySelectorAll("[data-map]").forEach(function (btn) {
  var box = btn.closest(".map");
  btn.hidden = false;
  btn.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = box.dataset.src;
    f.title = box.dataset.title;
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    box.querySelector(".map__frame").appendChild(f);
    box.classList.add("is-loaded");
    btn.hidden = true;
  });
});
