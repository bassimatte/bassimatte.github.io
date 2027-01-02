(() => {
  "use strict";
  const { sin, cos, PI, exp, pow, abs } = Math;
  const art = [...document.querySelectorAll("canvas[data-art]")];
  const field = document.querySelector('[data-art="field"]');
  if (!field) return;
  function draw(c, t = 0) {
    const box = c.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const scale = Math.min(devicePixelRatio, 2);
    const w = Math.round(scale * box.width),
      h = Math.round(scale * box.height);
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    const a = c.getContext("2d"),
      mode = c.dataset.art;
    if (!a) return;
    const W = 800,
      H = mode === "field" ? 480 : 310;
    a.setTransform(w / W, 0, 0, h / H, 0, 0);
    a.clearRect(0, 0, W, H);
    // Use the same grain positions when the canvas is resized or animated.
    let seed = 4930;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    function line(color, alpha, width = 1) {
      a.globalAlpha = alpha;
      a.strokeStyle = color;
      a.lineWidth = width;
      a.stroke();
    }
    function point(x, y, r, color, alpha = 1) {
      a.beginPath();
      a.arc(x, y, r, 0, 2 * PI);
      a.fillStyle = color;
      a.globalAlpha = alpha;
      a.fill();
    }
    function glow(x, y, r, color, alpha) {
      let g = a.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, color + "00");
      point(x, y, r, g, alpha);
    }
    function node(x, y, color, r = 3) {
      glow(x, y, 27, color, 0.35);
      glow(x, y, 11, color, 0.41);
      point(x, y, r, color);
      point(x, y, r * 0.54, "#ffffff", 0.87);
    }
    function curve(f, step = 3) {
      a.beginPath();
      for (let x = 0; x <= W + step; x += step) a.lineTo(x, f(x));
    }
    if (mode === "field") {
      glow(428, 230, 260, "#226959", 0.23);
      glow(635, 212, 180, "#976833", 0.12);
      const grad = a.createLinearGradient(0, 0, 800, 0);
      ["#59958200", "#62a598", "#abe6d2", "#95e6ce", "#ecd6a5", "#ffbd75", "#e8a86966"].forEach((col, i) =>
        grad.addColorStop(i / 6, col),
      );
      for (let i = 0; i < 580; i++) {
        const x = rand() * 800,
          y = rand() * 438 + 20;
        point(
          x,
          y,
          rand() * 0.95 + 0.27,
          x > 527 ? "#eec78c" : "#b0e8ce",
          rand() * 0.6 * sin((PI * x) / 800) * sin((PI * y) / 480),
        );
      }
      for (let i = 0; i < 4; i++) {
        const x = 169 + 162 * i,
          y = [201, 316, 118, 280][i];
        a.beginPath();
        a.moveTo(x, 70);
        a.lineTo(x, 417);
        a.moveTo(x - 6, 70);
        a.lineTo(x + 6, 70);
        a.moveTo(x - 6, 417);
        a.lineTo(x + 6, 417);
        line("#d2ecdd", 0.12, 0.8);
        a.beginPath();
        a.moveTo(x - 4, y);
        a.lineTo(x + 4, y);
        a.moveTo(x, y - 4);
        a.lineTo(x, y + 4);
        line("#d2ecdd", 0.55, 0.9);
      }
      function wave(x, v, k) {
        const u = x / 800,
          envelope = exp(-pow((u - 0.59) / 0.32, 2));
        const b = 2 * PI * u;
        return (
          235 +
          16 * sin(b + t) +
          envelope *
            ((95 + 27 * cos(b * 1.7 + t)) * sin(b * 1.38 + v * 1.65 + t * 0.38 + k * 0.78) +
              48 * cos(2.4 * b + v * 2.7 - t * 0.64 + k * 1.2) +
              28 * sin(3.2 * b + v * 0.49 + t * 0.42) +
              52 * v * cos(1.7 * b + t * 0.24 + k) +
              k * 18)
        );
      }
      a.globalCompositeOperation = "lighter";
      for (let k = 0; k < 2; k++) {
        for (let i = 0; i <= 68; i++) {
          const f = i / 68,
            v = 2 * f - 1;
          curve((x) => wave(x, v, k), 4);
          line(grad, (0.19 + 0.23 * pow(cos(PI * f), 4)) * (k ? 0.51 : 1), 0.85);
        }
        for (const v of [-1, 0, 1]) {
          curve((x) => wave(x, v, k));
          line(grad, 0.075, 10);
          line(grad, 0.13, 3);
          line(grad, k ? 0.37 : 0.79, 1.05);
        }
      }
      for (let j = 0; j < 525; j++) {
        const x = rand() * 790,
          v = rand() * 2 - 1;
        point(
          x,
          wave(x, v, j % 2) + (rand() - 0.5) * rand() * 100,
          rand() * 1.25 + 0.3,
          x < 489 ? "#aaf4d6" : "#ffd691",
          rand() * 0.76 * sin((PI * x) / 800),
        );
      }
      a.globalCompositeOperation = "source-over";
      [122, 255, 353, 485, 571, 676, 752].forEach((x, i) =>
        node(x, wave(x, (i % 3) - 1, i % 2), x < 510 ? "#abffe1" : "#ffd196", (i % 3) + 1.6),
      );
    }
    if (mode === "mantice") {
      glow(415, 164, 335, "#467d73", 0.36);
      const colors = ["#7dbfb1", "#edd0a3", "#9acebb", "#f6ca83", "#f2d9a8", "#d8b484"];
      for (let i = 0; i < 6; i++) {
        const f = (x) => 148 + 22 * (i - 2) + 32 * sin(x / 147 + 0.39 * i) + 14 * cos(x / 83 + 0.82 * i);
        const thick = (x) => 4 + 8 * pow(sin(x / 210 + i * 0.8), 2);
        const color = colors[i];
        curve(f);
        line(color, 0.035, 50);
        line(color, 0.04, 24);
        for (let j = -12; j <= 12; j++) {
          curve((x) => f(x) + (j * thick(x)) / 12);
          line(color, 0.035 + 0.28 * pow(abs(j) / 12, 5), 1.25);
        }
        curve((x) => f(x) - thick(x));
        line(color, 0.54, 1.3);
      }
    }
    if (mode === "glorb") {
      const col = "#ffb016";
      glow(318, 157, 205, "#ad5d01", 0.15);
      for (let i = 0; i < 95; i++) {
        let x = rand() * 800,
          y = rand() * 310;
        point(x, y, rand() * 2, col, 0.65 * rand());
        if (i % 15 === 0) node(x, y, col, 1.7);
      }
      for (let i = 0; i < 345; i++) {
        const x = i * 2.32;
        const amp =
          2 +
          [104, 218, 292, 402, 517, 701].reduce(
            (s, pos, j) =>
              s + exp(-pow((x - pos) / [16, 24, 7, 43, 14, 20][j], 2)) * [69, 91, 40, 120, 59, 80][j],
            0,
          ) *
            (0.2 + 0.8 * rand());
        a.beginPath();
        a.moveTo(x, 155 - amp);
        a.lineTo(x, 155 + amp * (0.3 + rand() * 0.88));
        line(col, 0.09, 9);
        line(col, 0.46 + rand() * 0.54, 1.85);
      }
      a.beginPath();
      a.moveTo(0, 155);
      a.lineTo(W, 155);
      line(col, 0.87);
    }
    if (mode === "campana") {
      for (let i = 0; i < 6; i++) {
        curve((x) => 150 + (41 + 7 * i) * sin(x / (28 + i * 2) + i * 1.9) * pow(sin(x / 176 + 0.3 * i), 2));
        line("#ebbc70", 0.4, 1.4);
      }
      for (const [x, y, r] of [
        [191, 157, 11],
        [388, 110, 7],
        [573, 181, 13],
        [633, 103, 4],
      ]) {
        glow(x, y, r * 6, "#efc67b", 0.3);
        node(x, y, "#f8c46c", r);
        for (let i = 1; i < 5; i++) {
          a.beginPath();
          a.arc(x, y, r * 2 * i, 0, PI * 2);
          line("#f8c46c", 0.44 / i, 1.1);
        }
      }
    }
    if (mode === "maresono") {
      for (let i = 0; i < 10; i++) {
        curve((x) => 90 + 21 * i + 18 * sin(x / 83 + i * 0.67) + 12 * cos(x / 47 + i * 0.3));
        line("#6be3d3", 0.21 + i * 0.032, 1.2);
        a.lineTo(805, 315);
        a.lineTo(0, 315);
        a.fillStyle = i < 7 ? "#2395a3" : "#09141c";
        a.globalAlpha = 0.095 + i * 0.008;
        a.fill();
      }
    }
    if (mode === "filigrana") {
      let f = (v, i) => [
        388 + 236 * sin(v * 2) + 36 * sin(7 * v + i * 0.1),
        155 + 88 * cos(v * 3 + i * 0.062) + 25 * sin(v * 5 + 0.05 * i),
      ];
      for (let i = 0; i < 10; i++) {
        a.beginPath();
        for (let j = 0; j <= 640; j++) a.lineTo(...f((j * PI) / 320, i));
        line("#a4cdb0", 0.32, 1);
      }
      [1.2, 2.4, 3.8].forEach((v, i) => node(...f(v, i), "#" + ["e9b86f", "76c3d6", "efa8a2"][i], 6));
    }
  }
  const toggle = document.querySelector(".motion");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let moving = !reducedMotion.matches;
  let visible = true;
  let frame,
    last = 0,
    time = 0;

  function animate(now) {
    // Limit the decorative wave to 20 fps and stop it off screen.
    if (now - last >= 50) {
      time += Math.min(now - last, 60) / 5200;
      draw(field, time);
      last = now;
    }
    frame = requestAnimationFrame(animate);
  }
  function updateMotion() {
    cancelAnimationFrame(frame);
    toggle.classList.toggle("still", !moving);
    const it = toggle.matches(":lang(it)");
    toggle.setAttribute(
      "aria-label",
      moving
        ? it
          ? "Pausa animazione"
          : "Pause animation"
        : it
          ? "Riprendi animazione"
          : "Resume animation",
    );
    if (moving && visible && !document.hidden) frame = requestAnimationFrame(animate);
  }
  if ("ResizeObserver" in window) {
    const sizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) draw(entry.target, entry.target === field ? time : 0);
    });
    art.forEach((canvas) => sizeObserver.observe(canvas));
  } else {
    art.forEach((canvas) => draw(canvas));
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    }).observe(field);
  }
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    moving = !moving;
    updateMotion();
  });
  reducedMotion.addEventListener?.("change", () => {
    moving = !reducedMotion.matches;
    updateMotion();
  });
  document.addEventListener("visibilitychange", updateMotion);
  updateMotion();

  const dialog = document.querySelector("dialog.screenshot-viewer");
  if (!dialog?.showModal) return;
  const image = dialog.querySelector("img");
  document.querySelectorAll("a.zoom").forEach((link) =>
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      dialog.showModal();
    }),
  );
  dialog.addEventListener("click", () => dialog.close());
})();
