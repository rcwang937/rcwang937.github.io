// Gentle 3D tilt that follows the mouse over selected images.
(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var MAX_TILT = 12;   // degrees
  var SCALE = 1.1;

  document.querySelectorAll(".image.avatar img, .robotera-photo img").forEach(function (el) {
    el.classList.add("tilt");
    var scale = el.closest(".image.avatar") ? SCALE : 1;  // only enlarge the avatar

    el.addEventListener("mousemove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;   // -0.5 .. 0.5
      var y = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add("is-tilting");
      el.style.transform =
        "perspective(600px) rotateX(" + (-y * MAX_TILT) + "deg) rotateY(" +
        (x * MAX_TILT) + "deg) scale(" + scale + ")";
    });

    el.addEventListener("mouseleave", function () {
      el.classList.remove("is-tilting");
      el.style.transform = "";
    });
  });
})();
