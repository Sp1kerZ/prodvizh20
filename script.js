const projectData = {
  currentWave: 47,
  members: "7160+",
  support: "@aplhelpbot",
  vipManager: "@aplvera"
};

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

console.log("Продвижение 2.0 portal loaded", projectData);
