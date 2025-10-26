document.getElementById("generateBtn").addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const education = document.getElementById("education").value;
  const experience = document.getElementById("experience").value;
  const skills = document.getElementById("skills").value.split(",");

  // Insert into template
  document.getElementById("r-name").innerText = name;
  document.getElementById("r-email").innerText = email;
  document.getElementById("r-phone").innerText = phone;
  document.getElementById("r-education").innerText = education;
  document.getElementById("r-experience").innerText = experience;

  const skillList = document.getElementById("r-skills");
  skillList.innerHTML = "";
  skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill.trim();
    skillList.appendChild(li);
  });

  document.getElementById("form-section").classList.add("hidden");
  document.getElementById("resume-preview").classList.remove("hidden");
});

document.getElementById("editBtn").addEventListener("click", () => {
  document.getElementById("resume-preview").classList.add("hidden");
  document.getElementById("form-section").classList.remove("hidden");
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const resume = document.getElementById("resume-content");
  const options = {
    margin: 0.5,
    filename: "My_Resume.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
  };
  html2pdf().set(options).from(resume).save();
});
