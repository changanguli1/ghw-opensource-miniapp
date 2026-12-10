const billInput = document.getElementById("billInput");
const tipSelect = document.getElementById("tipSelect");
const tipLabel = document.getElementById("tipLabel");
const peopleInput = document.getElementById("peopleInput");
const tipAmountEl = document.getElementById("tipAmount");
const totalAmountEl = document.getElementById("totalAmount");
const perPersonEl = document.getElementById("perPersonAmount");
const tipPills = document.querySelectorAll(".pill");
const themeToggle = document.getElementById("themeToggle");

let tasks = [
  { id: 1, title: "Initialize MIT-licensed open-source repository", done: true },
  { id: 2, title: "Configure CONTRIBUTING.md, SECURITY.md & CODEOWNERS", done: true },
  { id: 3, title: "Build responsive bill splitter & dark/light theme toggle", done: true },
  { id: 4, title: "Ship release & submit to MLH Global Hack Week", done: false }
];

function formatUSD(val) {
  return "$" + val.toFixed(2);
}

function recalculate() {
  const bill = Math.max(0, parseFloat(billInput.value) || 0);
  const tipPct = Math.max(0, parseFloat(tipSelect.value) || 0);
  const people = Math.max(1, parseInt(peopleInput.value, 10) || 1);

  const tipTotal = bill * (tipPct / 100);
  const grandTotal = bill + tipTotal;
  const perPerson = grandTotal / people;

  tipLabel.textContent = `Current tip: ${tipPct}%`;
  tipAmountEl.textContent = formatUSD(tipTotal);
  totalAmountEl.textContent = formatUSD(grandTotal);
  perPersonEl.textContent = formatUSD(perPerson);

  tipPills.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.tip) === tipPct);
  });
  updateMarkdownPreview(grandTotal, perPerson, people);
}

function updateMarkdownPreview(total, each, people) {
  const completed = tasks.filter((t) => t.done).length;
  const lines = [
    `### GHW Open Source Week — Sprint Snapshot`,
    `- Team Split: ${formatUSD(total)} across ${people} hackers (${formatUSD(each)} each)`,
    `- Milestones: ${completed}/${tasks.length} tasks completed`,
    ...tasks.map((t) => `  - [${t.done ? "x" : " "}] ${t.title}`)
  ];
  document.getElementById("markdownPreview").textContent = lines.join("\n");
  document.getElementById("progressText").textContent = `${completed} of ${tasks.length} completed`;
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");
    li.innerHTML = `
      <label class="task-left">
        <input type="checkbox" ${task.done ? "checked" : ""} data-id="${task.id}" />
        <span></span>
      </label>
      <button class="del-btn" type="button" data-del="${task.id}">Remove</button>
    `;
    li.querySelector("span").textContent = task.title;
    list.appendChild(li);
  });
  recalculate();
}

document.getElementById("taskList").addEventListener("click", (e) => {
  if (e.target.dataset.id) {
    const item = tasks.find((t) => t.id === Number(e.target.dataset.id));
    if (item) item.done = e.target.checked;
    renderTasks();
  } else if (e.target.dataset.del) {
    tasks = tasks.filter((t) => t.id !== Number(e.target.dataset.del));
    renderTasks();
  }
});

document.getElementById("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("taskInput");
  const val = input.value.trim();
  if (!val) return;
  tasks.push({ id: Date.now(), title: val, done: false });
  input.value = "";
  renderTasks();
});

tipPills.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipSelect.value = btn.dataset.tip;
    recalculate();
  });
});

[billInput, tipSelect, peopleInput].forEach((el) => el.addEventListener("input", recalculate));

themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  themeToggle.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
});

document.getElementById("exportBtn").addEventListener("click", async () => {
  const text = document.getElementById("markdownPreview").textContent;
  if (navigator.clipboard) await navigator.clipboard.writeText(text);
  document.getElementById("exportBtn").textContent = "Copied!";
  setTimeout(() => { document.getElementById("exportBtn").textContent = "Copy Markdown Summary"; }, 1500);
});

renderTasks();
