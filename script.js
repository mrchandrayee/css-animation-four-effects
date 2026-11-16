document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async () => {
    const card = button.closest(".animation-card");
    const code = card.querySelector(".full-code code").textContent;
    const original = button.textContent;

    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied!";
    } catch {
      button.textContent = "Select code";
    }

    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  });
});

document.querySelectorAll(".animation-card").forEach((card) => {
  const title = card.querySelector("h2");
  title.addEventListener("click", () => {
    card.classList.toggle("show-code");
  });
});
