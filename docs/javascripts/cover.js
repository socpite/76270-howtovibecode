(() => {
  let stopAnimation = () => {};

  function startCoverAnimation() {
    stopAnimation();

    const cover = document.querySelector("[data-vibe-cover]");
    if (!cover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const startingPositions = [0.04, 0.29, 0.54, 0.79];

    const mascots = [...cover.querySelectorAll("[data-mascot]")].map((element, index) => ({
      element,
      x: window.innerWidth * startingPositions[index],
      vx: Number(element.dataset.vx),
    }));

    let last = performance.now();
    let frame;

    function animate(now) {
      const scale = Math.min((now - last) / 16.67, 2.2);
      last = now;

      for (const mascot of mascots) {
        const bounds = mascot.element.getBoundingClientRect();
        const maxX = Math.max(0, window.innerWidth - bounds.width);
        const groundY = Math.max(0, window.innerHeight - bounds.height - 8);

        mascot.x += mascot.vx * scale;

        if (mascot.x <= 0 || mascot.x >= maxX) {
          mascot.x = Math.max(0, Math.min(maxX, mascot.x));
          mascot.vx *= -1;
        }

        mascot.element.style.transform = `translate3d(${mascot.x}px, ${groundY}px, 0)`;
      }

      frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    stopAnimation = () => cancelAnimationFrame(frame);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(startCoverAnimation);
  } else {
    startCoverAnimation();
  }

  window.addEventListener("pagehide", () => stopAnimation(), { once: true });
})();
