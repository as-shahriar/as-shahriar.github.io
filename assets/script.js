const theme = document.querySelector(".theme");
const trigger = theme.querySelector("summary");
const checkmark = theme.querySelector(".check");
const options = Array.from(theme.querySelectorAll("button"));

function updateTheme(value) {
  document.documentElement.dataset.theme = value;
  for (const option of options) {
    const selected = option.dataset.value === value;
    option.setAttribute("aria-pressed", selected);
    if (selected) {
      option.append(checkmark);
      trigger.querySelector("use").setAttribute("href", option.querySelector("use").getAttribute("href"));
      trigger.querySelector("span").textContent = option.textContent;
      trigger.setAttribute("aria-label", "Color theme: " + option.textContent);
    }
  }
}

function closeTheme() {
  theme.open = false;
  trigger.focus();
}

updateTheme(document.documentElement.dataset.theme || "system");
for (const option of options) {
  option.addEventListener("click", () => {
    updateTheme(option.dataset.value);
    closeTheme();
    try {
      localStorage.setItem("appearance", option.dataset.value);
    } catch {}
  });
}

theme.addEventListener("keydown", event => {
  if (event.key === "Escape" && theme.open) closeTheme();
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  theme.open = true;
  const index = options.indexOf(event.target);
  const step = event.key === "ArrowDown" ? 1 : -1;
  const next = index < 0 ? options.findIndex(option => option.ariaPressed === "true")
    : (index + step + options.length) % options.length;
  options[next].focus();
});
document.addEventListener("click", event => {
  if (!theme.contains(event.target)) theme.open = false;
});
theme.addEventListener("focusout", event => {
  if (event.relatedTarget && !theme.contains(event.relatedTarget)) theme.open = false;
});

const email = document.querySelector(".email a");
const statusMessage = document.querySelector(".email output");
let feedbackTimer;
document.querySelector(".email button").addEventListener("click", async () => {
  clearTimeout(feedbackTimer);
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    statusMessage.textContent = "Email copied";
  } catch {
    window.getSelection().selectAllChildren(email);
    statusMessage.textContent = "Email selected. Copy it manually.";
  }
  feedbackTimer = setTimeout(() => { statusMessage.textContent = ""; }, 3000);
});

const today = new Date();
for (const tenure of document.querySelectorAll(".tenure[data-start]")) {
  const [year, month] = tenure.dataset.start.split("-").map(Number);
  const currentMonth = today.getMonth() + 1;
  const total = (today.getFullYear() - year) * 12 + (currentMonth - month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const duration = [];
  if (years) duration.push(years + (years === 1 ? " yr" : " yrs"));
  if (months) duration.push(months + (months === 1 ? " mo" : " mos"));
  tenure.textContent = duration.join(" ");
}

const links = Array.from(document.querySelectorAll("nav a"));
const sections = links.map(link => document.querySelector(link.hash));
const bar = document.querySelector(".bar");
let active = links[0];

function updateNavigation() {
  const threshold = bar.offsetHeight + 40;
  const atBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
  const section = sections.findLastIndex(item => item.getBoundingClientRect().top <= threshold);
  let current = links[section];
  if (atBottom && window.scrollY > 0) {
    const target = links.findIndex(link => link.hash === location.hash);
    const visible = sections[target]?.getBoundingClientRect().top >= bar.offsetHeight;
    current = visible ? links[target] : links.at(-1);
  }
  if (current && active !== current) {
    active.removeAttribute("aria-current");
    current.setAttribute("aria-current", "location");
    active = current;
  }
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", updateNavigation);
updateNavigation();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw_cached_site.js").catch(console.error);
}
