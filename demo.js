document
  .querySelectorAll("#brand,#footbrand")
  .forEach((i) => (i.src = document.querySelector("nav img").src));
function toggleDay() {
  const day = document.body.classList.toggle("day");
  document.querySelector(".theme").textContent = day
    ? "Show Ember night"
    : "Show daylight";
}
if (new Date().getHours() >= 7 && new Date().getHours() < 19) toggleDay();
const el = (id) => document.getElementById(id),
  press = (b, y) => b.setAttribute("aria-pressed", String(y)),
  fmt = (s) =>
    [
      ...(s >= 3600 ? [Math.floor(s / 3600)] : []),
      Math.floor((s % 3600) / 60),
      s % 60,
    ]
      .map((x, i) => (s >= 3600 && !i ? x : String(x).padStart(2, "0")))
      .join(":");
let handle,
  seconds = 42,
  walk = false;
const marks = [60, 300, 900, 1800, 3600],
  colors = ["#ffad62", "#ff758d", "#ffdfa4", "#90e3cf", "#fff4e5"];
function draw(t) {
  seconds = t;
  el("digits").textContent = fmt(t);
  el("face").innerHTML = marks
    .map((m, i) => {
      let start = marks[i - 1] || 0;
      if (i && t <= start) return "";
      return (
        '<g transform="rotate(-90 160 160)" fill="none" stroke-width="7"><circle cx="160" cy="160" r="' +
        (151 - 10 * i) +
        '" stroke="#502737"/><circle cx="160" cy="160" r="' +
        (151 - 10 * i) +
        '" stroke="' +
        colors[i] +
        '" pathLength="100" stroke-dasharray="' +
        Math.min(100, (100 * (t - start)) / (m - start)) +
        ' 100"/></g>'
      );
    })
    .join("");
  el("caption").textContent =
    t < 60 ? 60 - t + " seconds to a minute" : "One minute done";
  el("state").textContent = handle
    ? walk && t % 60 >= 20
      ? "Walk"
      : "Running"
    : "Preview";
}
function stop() {
  clearInterval(handle);
  handle = null;
  el("play").textContent = "Start a minute";
  el("play").onclick = () => begin(false);
}
function reset() {
  stop();
  draw(0);
}
function begin(w) {
  reset();
  walk = w;
  el("timer").scrollIntoView();
  resume();
}
function resume() {
  const origin = Date.now() - seconds * 1000;
  handle = setInterval(
    () => draw(Math.floor((Date.now() - origin) / 1000)),
    200,
  );
  draw(seconds);
  el("play").textContent = "Pause";
  el("play").onclick = () => {
    stop();
    el("state").textContent = "Paused";
    el("play").textContent = "Resume";
    el("play").onclick = resume;
  };
}
marks.forEach((m) => {
  let b = document.createElement("button");
  b.textContent = m / 60 + " min";
  b.onclick = () => {
    stop();
    draw(m);
  };
  el("times").append(b);
});
draw(42);
let all = false;
function medalList(show) {
  all = show;
  el("collection").replaceChildren();
  el("reveal").textContent = show
    ? "Back to earned medals"
    : "Preview all six designs";
  [1, 5, 10, 15, 30, 60].slice(0, show ? 6 : 3).forEach((m, i) => {
    let b = document.createElement("button"),
      c = ["#ffbd78", "#a3efdb", "#ff819c", "#c1adff", "#82cdff", "#ffe274"][i];
    b.innerHTML =
      '<svg viewBox="0 0 112 122"><path d="M19 4H45L76 62H50Z" fill="' +
      c +
      '"/><path d="M65 4H92L61 64H35Z" fill="' +
      c +
      '"/><path d="M26 4L52 53M85 4L59 53" stroke="#361526" stroke-width="5"/><circle cx="56" cy="71" r="46" fill="' +
      c +
      '"/><circle cx="56" cy="71" r="40" fill="#32172b"/><circle cx="56" cy="71" r="36" stroke="' +
      c +
      '" stroke-dasharray="2 4" fill="none"/><text x="56" y="82" text-anchor="middle" fill="' +
      c +
      '" font-family="Race" font-size="43">' +
      m +
      '</text><text x="56" y="95" font-size="9" text-anchor="middle" fill="' +
      c +
      '">MIN</text></svg>' +
      [
        "First light",
        "Sunrise",
        "Open road",
        "High noon",
        "Golden hour",
        "Horizon",
      ][i];
    b.onclick = () =>
      (el("story").textContent =
        i < 3
          ? "First " + m + " min · " + ["3 May", "10 May", "24 May"][i]
          : "Design preview · " + m + " minutes in one outing");
    el("collection").append(b);
  });
  el("collection").firstChild.click();
}
medalList(false);
