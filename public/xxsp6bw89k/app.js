(() => {
  const W = window.WISH;
  const $ = (id) => document.getElementById(id);
  const SVG = "http://www.w3.org/2000/svg";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- words ---------- */

  function make(tag, text, className = "") {
    const el = document.createElement(tag);
    el.textContent = text;
    el.className = className;
    return el;
  }

  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = W[el.dataset.t]));
  document.querySelectorAll("[data-date]").forEach((el) => (el.textContent = W.date));
  const couple = ({ name, parent }) => [make("span", name, "name"), make("span", parent, "parent")];
  $("coverNames").append(...couple(W.bride), make("span", "&", "amp"), ...couple(W.groom));
  $("greeting").textContent = W.greeting;
  $("lines").append(...W.lines.map((line) => make("p", line)));
  // each part of the letter appears one after another
  [...$("card").querySelectorAll("h2, p")].forEach((el, i) => el.style.setProperty("--i", i));

  /* ---------- drawing: flowers on the arch + bunga manggar ---------- */

  function shape(parent, tag, attrs) {
    const el = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    parent.append(el);
    return el;
  }

  function flower(x, y, size, petal, heart, order) {
    const at = shape($("flowers"), "g", { transform: `translate(${x} ${y}) scale(${size})` });
    const pop = shape(at, "g", { class: "bloom", style: `--i:${order}` });
    for (const a of [-35, 145]) shape(pop, "ellipse", { cx: 15, cy: 0, rx: 10, ry: 4.5, fill: "#5f9c74", transform: `rotate(${a + order * 23})` });
    for (let a = 0; a < 360; a += 72) shape(pop, "ellipse", { cx: 0, cy: -7.5, rx: 6, ry: 8, fill: petal, transform: `rotate(${a + order * 11})` });
    shape(pop, "circle", { r: 4.5, fill: heart });
  }

  const colours = [
    ["#fffaf3", "#f2c14e"],
    ["#f08f7e", "#fbeed8"],
    ["#c8455c", "#f2c14e"],
    ["#f2c14e", "#8c2f45"],
  ];
  // [x, y, size]: a cluster over the top-left of the arch, a smaller one lower right
  [
    [72, 128, 1.25], [87, 95, 1], [112, 70, 1.35], [145, 53, 0.9], [68, 163, 0.85], [172, 46, 0.65],
    [292, 190, 1.05], [296, 223, 0.75], [281, 120, 0.7], [68, 322, 1], [90, 333, 0.7], [292, 322, 1.15], [268, 335, 0.7],
  ].forEach(([x, y, s], i) => flower(x, y, s, ...colours[i % colours.length], i));

  // bunga manggar: the tall palm-blossom sprays that stand beside a Malay wedding dais
  [[34, 0], [326, 1]].forEach(([x, side]) => {
    const sway = shape($("manggar"), "g", { class: `manggar${side ? " late" : ""}` });
    shape(sway, "path", { d: `M${x} 340V158`, stroke: "#d9ab52", "stroke-width": 4, "stroke-linecap": "round" });
    for (let i = 0; i < 17; i++) {
      const a = ((-175 + i * 21.2) * Math.PI) / 180;
      const long = i % 2 ? 31 : 43;
      const ex = x + Math.cos(a) * long * 0.74;
      const ey = 150 + Math.sin(a) * long + 15; // the tips droop
      const cx = x + Math.cos(a) * long * 0.62;
      const cy = 150 + Math.sin(a) * long * 1.15 - 12;
      const colour = ["#f2c14e", "#f08f7e", "#fbeed8"][i % 3];
      shape(sway, "path", { d: `M${x} 156Q${cx} ${cy} ${ex} ${ey}`, fill: "none", stroke: colour, "stroke-width": 1.8, "stroke-linecap": "round" });
      shape(sway, "circle", { cx: ex, cy: ey, r: 3, fill: colour });
    }
    shape(sway, "circle", { cx: x, cy: 155, r: 8, fill: "#c8455c", stroke: "#f2c14e", "stroke-width": 2 });
  });

  // optional picture instead of the drawing (see openingImage in text.js)
  let art = $("scene");
  if (W.openingImage) {
    const img = new Image();
    img.src = W.openingImage;
    img.alt = "";
    img.id = "scene";
    img.onerror = () => img.replaceWith(art); // wrong file name: keep the drawing
    $("coverArt").replaceChildren(img);
  }

  /* ---------- petals ---------- */

  function petal(burst) {
    const p = document.createElement("i");
    const rand = (min, max) => min + Math.random() * (max - min);
    p.style.cssText = `--c:${["#fffaf3", "#f4b3a4", "#f2c14e", "#d96a7c"][Math.floor(rand(0, 4))]};--s:${rand(7, 13)}px;`;
    if (burst) {
      p.className = "burst";
      p.style.cssText += `--x:${rand(-48, 48)}vw;--y:${rand(-55, 25)}vh;--r:${rand(-400, 400)}deg;--d:${rand(0, 0.15)}s`;
      p.addEventListener("animationend", () => p.remove());
    } else {
      p.style.cssText += `left:${rand(0, 98)}%;--x:${rand(-60, 60)}px;--r:${rand(180, 540)}deg;--t:${rand(8, 15)}s;--d:${rand(-14, 1)}s`;
    }
    // the burst flies in front of everything; the slow falling petals stay behind the words
    (burst ? document.body : $("petals")).append(p);
  }

  /* ---------- music ---------- */

  const song = $("song");
  const sound = $("sound");
  let wanted = true; // false once the visitor turns the music off
  const play = () => { if (W.music && wanted) song.play().catch(() => {}); };
  // The speaker shows "on" by default. It only shows "off" after the visitor turns it off.
  sound.addEventListener("click", () => {
    wanted = song.paused; // silent (blocked or off): turn on. Playing: turn off.
    sound.setAttribute("aria-pressed", String(wanted));
    if (wanted) play();
    else song.pause();
  });
  // stay quiet while the page is in the background
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) song.pause();
    else play();
  });

  // Start on the main page. Most phones refuse sound until the visitor touches
  // the screen, so if that happens the first tap anywhere starts it.
  const taps = ["pointerup", "touchend", "click", "keydown"];
  const firstTap = (e) => { if (!sound.contains(e.target)) play(); }; // the button handles itself
  song.addEventListener("playing", () => taps.forEach((t) => document.removeEventListener(t, firstTap, true)));
  if (W.music) {
    song.src = W.music;
    song.addEventListener("error", () => (sound.hidden = true));
    sound.hidden = false;
    taps.forEach((t) => document.addEventListener(t, firstTap, true));
    play();
  }

  /* ---------- open / watch again ---------- */

  function show(wishOpen) {
    $("cover").hidden = wishOpen;
    $("wish").hidden = !wishOpen;
    const node = document.getElementById("scene");
    node.classList.toggle("settled", wishOpen); // no walk-in the second time
    (wishOpen ? $("wishArt") : $("coverArt")).append(node);
    scrollTo(0, 0);
    (wishOpen ? $("card") : $("open")).focus({ preventScroll: true });
  }

  $("open").addEventListener("click", () => {
    play();
    if (calm) return show(true);
    $("open").disabled = true;
    for (let i = 0; i < 36; i++) petal(true);
    $("cover").classList.add("leaving");
    setTimeout(() => {
      $("cover").classList.remove("leaving");
      $("open").disabled = false;
      show(true);
    }, 520);
  });
  $("again").addEventListener("click", () => show(false));

  if (!calm) for (let i = 0; i < 14; i++) petal(false);
})();
