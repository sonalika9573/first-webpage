const contactBtn = document.querySelector("#contact-btn");
const contactOutput = document.querySelector("#contact-output");

contactBtn.addEventListener("click", () => {
  const isHidden = contactOutput.classList.contains("hidden");

  if (isHidden) {
    contactOutput.textContent = "Email: alex.rivera@example.com";
    contactOutput.classList.remove("hidden");
    contactBtn.textContent = "Hide Contact Email";
  } else {
    contactOutput.classList.add("hidden");
    contactBtn.textContent = "Show Contact Email";
  }
});