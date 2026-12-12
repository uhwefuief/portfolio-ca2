"use strict";

// Edit this object to update the personal details across the portfolio.
const profile = {
  name: "Yu Jie Chen",
  discipline: "Computing · Data & Analytics",
  positioning: "Final-year computing student at TU Dublin.",
  photo: "portrait.png",
  photoAlt: "",
  about: "I study Computing at TU Dublin and expect to graduate in June 2027. My coursework has taken me from building a web app for EV charging records to comparing neural network models and visualising PC benchmark data.",
  school: "Technological University Dublin",
  programme: "BSc (Hons) Computing",
  studyDates: "September 2023 – June 2027 (expected)",
  previousGpa: "Previous academic year GPA: 2.73 (to be confirmed)",
  experience: [
    {
      role: "Deli Assistant",
      employer: "Dunnes Stores, Cornelscourt",
      dates: "July 2025 – Present",
      description: "Serve customers and maintain service standards during busy deli shifts."
    },
    {
      role: "Machine Operator",
      employer: "Jabil, Bray",
      dates: "May 2023 – September 2023",
      description: "Completed quality checks on more than 240 units per shift and escalated issues promptly."
    },
    {
      role: "General Operator",
      employer: "Profile Lighting and Power, Bray",
      dates: "May 2022 – September 2022",
      description: "Tested and inspected emergency lighting systems in line with safety procedures."
    }
  ],
  skills: ["Python", "SQL", "Tableau", "Power BI", "Excel", "Data preparation", "Keras", "JavaScript", "SvelteKit", "Supabase"],
  achievements: "At the October 2024 Healthcare Hackathon, I worked in a three-person team to build a patient activity monitoring prototype for pressure-ulcer prevention in 24 hours.",
  email: "x00206926@mytudublin.ie",
  careerUrl: "https://github.com/uhwefuief",
  careerLabel: "GitHub"
};


const filterButtons = document.querySelectorAll("#project-filters button");
const projectCards = document.querySelectorAll("#project-list > [data-topic]");
const projectCount = document.querySelector("#project-count");

function showProjects(topic) {
  let count = 0;
  for (const card of projectCards) {
    card.hidden = topic !== "All" && card.dataset.topic !== topic;
    if (!card.hidden) count++;
  }

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.topic === topic));
  }

  projectCount.classList.toggle("visually-hidden", topic === "All" && count > 0);
  projectCount.textContent = count === 0
    ? "No projects match this topic."
    : count + (count === 1 ? " project" : " projects");
}

for (const button of filterButtons) {
  button.addEventListener("click", () => showProjects(button.dataset.topic));
}

// Counts at €1,500 and €2,000 from the recorded benchmark analysis.
const budgetCounts = {
  16: [82, 112],
  32: [27, 103],
  64: [0, 55],
  128: [0, 0]
};

const ramSelect = document.querySelector("#ram-capacity");
const chartBars = document.querySelectorAll(".chart-bar");
const chartValues = document.querySelectorAll(".chart-value");
const chartResult = document.querySelector("#budget-result");

function updateChart() {
  const ram = ramSelect.value;
  const counts = budgetCounts[ram];

  for (let index = 0; index < counts.length; index++) {
    const position = (100 * counts[index] / 120) + "%";
    chartBars[index].style.width = position;
    chartValues[index].style.left = position;
    chartValues[index].textContent = counts[index];
  }

  chartResult.textContent = `With ${ram} GB RAM, ${counts[0]} combinations qualify at €1,500 and ${counts[1]} at €2,000.`;
}

ramSelect.addEventListener("change", updateChart);

function element(tag, className, content) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = content;
  return node;
}

for (const field of document.querySelectorAll("[data-profile]")) {
  field.textContent = profile[field.dataset.profile] || field.dataset.fallback || "";
}

if (profile.name) document.title = profile.name + " | Portfolio";

if (profile.photo) {
  const portrait = document.querySelector("#portrait");
  portrait.alt = profile.photoAlt || (profile.name ? "Portrait of " + profile.name : "Portrait");
  portrait.src = profile.photo;
  document.querySelector("#portrait-column").hidden = false;
}

document.querySelector("#skill-list").replaceChildren(
  ...profile.skills.map(skill => element("li", "", skill))
);

const experienceList = document.querySelector("#experience-list");
for (const job of profile.experience) {
  const item = element("li", "mb-3");
  item.append(
    element("h3", "h6 mb-1", job.role + " · " + job.employer),
    element("p", "text-body-secondary small mb-1", job.dates),
    element("p", "mb-0", job.description)
  );
  experienceList.append(item);
}

const email = profile.email.trim();
const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const careerUrl = profile.careerUrl.trim();
const hasCareerUrl = /^https?:\/\//i.test(careerUrl);

for (const note of document.querySelectorAll("[data-contact-empty]")) {
  note.hidden = hasEmail || hasCareerUrl;
}
for (const link of document.querySelectorAll("[data-email]")) {
  if (!hasEmail) continue;
  link.href = "mailto:" + email;
  link.textContent = email;
  link.closest("[data-email-row]").hidden = false;
}
for (const link of document.querySelectorAll("[data-career]")) {
  if (!hasCareerUrl) continue;
  link.href = careerUrl;
  link.textContent = profile.careerLabel;
  link.closest("[data-career-row]").hidden = false;
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.disabled = !hasEmail;
  button.addEventListener("click", async () => {
    const status = button.closest(".modal-body, #contact").querySelector("[data-copy-status]");
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = "Email copied.";
    } catch {
      status.textContent = "Could not copy. Select the email address above to copy it manually.";
    }
  });
}

