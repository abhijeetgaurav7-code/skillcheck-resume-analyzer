// Add more skills here. Each one is counted only once.
const skills = [
  "Java", "Spring Boot", "Hibernate", "Maven", "JPA", "Python", "Django",
  "FastAPI", "C", "C++", "C#", "HTML", "CSS", "JavaScript", "TypeScript",
  "React", "Node.js", "SQL", "MySQL", "PostgreSQL", "MongoDB", "Git",
  "GitHub", "REST API", "Docker", "Linux", "AWS", "Excel", "Power BI",
  "Tableau", "Pandas", "NumPy", "Machine Learning", "SAP", "ABAP"
];

function get(id) {
  return document.getElementById(id);
}

const resume = get("resume");
const job = get("job");
get("dictionary").textContent = skills.join(", ");

// Exact boundaries prevent Java matching JavaScript, or C matching C++.
function containsSkill(text, skill) {
  const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let pattern = escaped.replaceAll(" ", "\\s+");
  if (skill === "REST API") pattern += "s?";
  const rule = new RegExp("(^|[^a-z0-9_+#])" + pattern + "(?![a-z0-9_+#])", "i");
  return rule.test(text);
}

function hideResults() {
  get("results").hidden = true;
  get("error").textContent = "";
  get("evidence").replaceChildren();
  get("missing").replaceChildren();
}

function checkSkills() {
  hideResults();
  if (!resume.value.trim() || !job.value.trim()) {
    get("error").textContent = "Please fill in both boxes or click Try example.";
    return;
  }

  // Step 1. Collect skills listed in the job description.
  const required = skills.filter(skill => containsSkill(job.value, skill));
  if (required.length === 0) {
    get("error").textContent = "No supported job skills found. Check the list below.";
    return;
  }

  // Step 2. Look for the first matching resume line for each skill.
  const lines = resume.value.split("\n");
  let matches = 0;
  for (const skill of required) {
    const line = lines.find(text => containsSkill(text, skill));
    if (line) {
      matches++;
      const row = document.createElement("li");
      const title = document.createElement("b");
      title.textContent = skill;
      row.append(title, line.trim());
      get("evidence").append(row);
    } else {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = skill;
      get("missing").append(tag);
    }
  }

  // Step 3. Calculate and display keyword coverage.
  const percentage = Math.round(matches / required.length * 100);
  get("score").textContent = percentage + "%";
  get("bar").value = percentage;
  get("count").textContent = matches + " of " + required.length + " recognized job skills appear in your resume.";
  if (matches === required.length) get("missing").textContent = "All recognized keywords appear.";
  if (matches === 0) get("evidence").textContent = "No matching lines found.";
  get("results").hidden = false;
  get("results").scrollIntoView({block:"nearest"});
}

get("check").onclick = checkSkills;
get("print").onclick = () => window.print();
resume.oninput = hideResults;
job.oninput = hideResults;

get("sample").onclick = () => {
  if ((resume.value || job.value) && !confirm("Replace both boxes with example text?")) return;
  resume.value = "Built a student management system using Java and Spring Boot.\nWrote SQL queries to fetch student records.\nDesigned a dashboard using HTML and CSS.";
  job.value = "Java developer intern. Skills required: Java, Spring Boot, SQL, Git and Docker.";
  checkSkills();
};

get("clear").onclick = () => {
  resume.value = "";
  job.value = "";
  hideResults();
  resume.focus();
};
