const themeToggle = document.getElementById("themeToggle");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiAnswer = document.getElementById("aiAnswer");
const aiAnswerText = document.getElementById("aiAnswerText");
const chips = document.querySelectorAll(".chip");
const orbItems = document.querySelectorAll(".orb-item");
const radarCircle = document.getElementById("radarCircle");
const skillGlowBadge = document.getElementById("skillGlowBadge");
const skillGlowDesc = document.getElementById("skillGlowDesc");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  themeToggle.textContent = document.body.classList.contains("light-mode")
    ? "🌙"
    : "☀";
});

function getFirstPersonReply(text) {
  const q = text.toLowerCase();

  if (q.includes("who") || q.includes("aryan") || q.includes("about")) {
    return "I am Aryan Raj, currently pursuing my Bachelor of Computer Applications (BCA). I focus on turning practical logic into reliable, user-friendly applications.";
  }

  if (q.includes("skill") || q.includes("tech") || q.includes("core")) {
    return "My core skills include Frontend (HTML5, CSS3, JavaScript), Backend and Database (Python, SQL), and Version Control (Git, GitHub, VS Code).";
  }

  if (q.includes("project") || q.includes("featured") || q.includes("build")) {
    return "I have built 2 featured projects: 1. Personal Developer Portfolio (HTML5, CSS3, JavaScript), and 2. Student Record Management System (Python, SQL). Select any project card below to open the code on GitHub.";
  }

  if (
    q.includes("work") ||
    q.includes("together") ||
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("email")
  ) {
    return "You can reach me at kumararyan2005816@gmail.com or use the mail icon in the top bar. I am open to entry-level software and web developer roles.";
  }

  return "I am Aryan Raj, a BCA student working with HTML5, CSS3, JavaScript, Python, SQL, and Git/GitHub across 2 projects. Ask about my skills, projects, or contact details.";
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    aiInput.value = chip.textContent.trim();
    aiInput.focus();
  });
});

aiForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = aiInput.value.trim();
  if (!val) return;
  aiAnswerText.textContent = getFirstPersonReply(val);
  aiAnswer.classList.remove("hidden");
});

orbItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.stopPropagation();
    const isSame =
      item.classList.contains("active") &&
      radarCircle.classList.contains("paused");

    orbItems.forEach((el) => el.classList.remove("active"));

    if (isSame) {
      item.classList.add("active");
      radarCircle.classList.remove("paused");
    } else {
      item.classList.add("active");
      radarCircle.classList.add("paused");
      skillGlowBadge.textContent = item.dataset.badge;
      skillGlowDesc.textContent = item.dataset.detail;
    }
  });
});

document.addEventListener("click", () => {
  if (radarCircle) {
    radarCircle.classList.remove("paused");
  }
});