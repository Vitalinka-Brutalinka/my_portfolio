// Example release plan: [area, risk score (impact × likelihood), hours], highest risk first.
const areas = [
  ["Purchases credit the right balance", 25, 6],
  ["Billing in all three app stores", 20, 8],
  ["Core game loop", 20, 5],
  ["Progress survives the update", 15, 4],
  ["Event contracts in Kafka", 12, 3],
  ["Exploring the new feature", 12, 6],
  ["Automated UI regression", 9, 2],
  ["Older devices and OS versions", 8, 6],
  ["Translations and layout", 4, 4],
  ["Settings and profile screens", 2, 3],
];
const slider = document.getElementById("hours");
const totalRisk = areas.reduce((sum, [, risk]) => sum + risk, 0);

function render() {
  const hours = Number(slider.value);
  let used = 0;
  let covered = 0;
  let count = 0;
  while (count < areas.length && used + areas[count][2] <= hours) {
    used += areas[count][2];
    covered += areas[count][1];
    count++;
  }

  document.getElementById("hours-out").textContent = `${hours} hours`;
  slider.setAttribute("aria-valuetext", `${hours} hours`);
  const left = areas.length - count;
  document.getElementById("summary").textContent = left
    ? `Covers ${Math.round((covered / totalRisk) * 100)}% of the scored risk. The ${left === 1 ? "area" : `${left} areas`} below the line would ship untested, so the team agrees to that before release.`
    : "Covers everything on the list. Most releases don’t get this much time.";

  document.getElementById("plan").replaceChildren(
    ...areas.map(([name, risk, time], i) => {
      const li = document.createElement("li");
      li.className = i < count ? "" : i === count ? "out cut" : "out";
      for (const text of [name, `risk ${risk}`, `${time} h`]) {
        const span = document.createElement("span");
        span.textContent = text;
        li.append(span);
      }
      return li;
    })
  );
}
slider.addEventListener("input", render);
render();
