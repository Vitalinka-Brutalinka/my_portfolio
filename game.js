// "Find the bug": invented payment screens. Row: [label, value, isBug].
const rounds = [
  {
    title: "Checkout",
    rows: [["Headphones", "£12.50"], ["Phone case", "£8.00"], ["Delivery", "£3.00"], ["Total", "£24.50", true]],
    why: "The items add up to £23.50, so the customer pays £1 too much.",
  },
  {
    title: "Transfer receipt",
    rows: [["Amount", "£200.00"], ["Sent", "14 March, 10:42"], ["Arrived", "14 March, 10:39", true], ["Status", "Completed"]],
    why: "The money arrived three minutes before it was sent.",
  },
  {
    title: "Account statement",
    rows: [["Opening balance", "£500.00"], ["Salary", "+£2,100.00"], ["Rent", "−£900.00"], ["Refund from shop", "−£25.00", true], ["Closing balance", "£1,725.00"]],
    why: "A refund should add money. The closing balance is right, so only the sign on screen is wrong.",
  },
];
const $ = (id) => document.getElementById(id);
let round = 0;

function show() {
  const { title, rows } = rounds[round];
  $("round").textContent = `Screen ${round + 1} of ${rounds.length}`;
  $("screen-title").textContent = title;
  $("feedback").textContent = "One line is wrong. Tap it.";
  $("next").hidden = true;
  $("reveal").hidden = false;
  $("rows").replaceChildren(
    ...rows.map(([label, value, isBug]) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      for (const text of [label, value]) {
        const span = document.createElement("span");
        span.textContent = text;
        button.append(span);
      }
      if (isBug) button.dataset.bug = "";
      button.addEventListener("click", () => (isBug ? solve(true) : miss(button, label)));
      li.append(button);
      return li;
    })
  );
}

function miss(button, label) {
  button.disabled = true;
  $("feedback").textContent = `${label} is correct. Try another line.`;
}

function solve(found) {
  for (const button of $("rows").querySelectorAll("button")) {
    button.disabled = true;
    button.classList.toggle("bug", "bug" in button.dataset);
  }
  $("feedback").textContent = (found ? "Found it. " : "Here it is. ") + rounds[round].why;
  $("reveal").hidden = true;
  $("next").hidden = false;
  $("next").textContent = round < rounds.length - 1 ? "Next screen" : "Play again";
  $("next").focus({ preventScroll: true });
}

$("reveal").addEventListener("click", () => solve(false));
$("next").addEventListener("click", () => {
  round = (round + 1) % rounds.length;
  show();
  $("rows").querySelector("button").focus({ preventScroll: true });
});
show();
