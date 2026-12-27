(function () {
  var header = document.querySelector("[data-site-header]");
  var sentinel = document.querySelector("[data-header-sentinel]");
  if (!header || !sentinel || !("IntersectionObserver" in window)) return;

  new IntersectionObserver(function (entries) {
    header.classList.toggle("is-scrolled", !entries[0].isIntersecting);
  }).observe(sentinel);
})();

(function () {
  var stage = document.querySelector("[data-hero-stage]");
  if (!stage) return;
  if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

  var hero = stage.closest(".home-hero") || stage;
  var frame = 0;
  var x = 0;
  var y = 0;

  hero.addEventListener("pointermove", function (event) {
    var rect = hero.getBoundingClientRect();
    x = (event.clientX - rect.left) / rect.width - 0.5;
    y = (event.clientY - rect.top) / rect.height - 0.5;
    if (!frame) frame = requestAnimationFrame(apply);
  });

  hero.addEventListener("pointerleave", function () {
    x = 0;
    y = 0;
    if (!frame) frame = requestAnimationFrame(apply);
  });

  function apply() {
    frame = 0;
    stage.style.setProperty("--tilt-x", (y * -8).toFixed(2) + "deg");
    stage.style.setProperty("--tilt-y", (x * 10).toFixed(2) + "deg");
  }
})();

(function () {
  document.querySelectorAll(".post-content div.highlight").forEach(function (block) {
    var pre = block.querySelector("pre");
    if (!pre || !navigator.clipboard) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code to clipboard");

    button.addEventListener("click", function () {
      var code = pre.querySelector("code") || pre;
      navigator.clipboard.writeText(code.innerText.replace(/\n$/, "")).then(
        function () { flash(button, "Copied"); },
        function () { flash(button, "Failed"); }
      );
    });

    block.classList.add("has-copy");
    block.appendChild(button);
  });

  function flash(button, label) {
    button.textContent = label;
    button.dataset.state = label.toLowerCase();
    clearTimeout(button._timer);
    button._timer = setTimeout(function () {
      button.textContent = "Copy";
      delete button.dataset.state;
    }, 1600);
  }
})();