(() => {
  const buttons = document.querySelectorAll("button");
  const panels = document.querySelectorAll(".composition-plane, .volume-bar");

  const scale = () => document.body.getBoundingClientRect().width / document.body.offsetWidth;
  const setPos = (el, e, factor) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - r.left) / factor}px`);
    el.style.setProperty("--my", `${(e.clientY - r.top) / factor}px`);
  };

  document.addEventListener("pointermove", (e) => {
    const factor = scale();
    document.documentElement.style.setProperty("--pointer-x", `${e.clientX / factor}px`);
    document.documentElement.style.setProperty("--pointer-y", `${e.clientY / factor}px`);
    buttons.forEach((el) => setPos(el, e, factor));
    panels.forEach((el) => setPos(el, e, factor));
    document.body.classList.add("reveal-on");
  });

  document.documentElement.addEventListener("mouseleave", () => {
    document.body.classList.remove("reveal-on");
  });
})();