const copyBtn = document.getElementById("copy-email");

if (copyBtn) {
  const label = copyBtn.querySelector("span");
  let timer;

  copyBtn.addEventListener("click", async () => {
    clearTimeout(timer);

    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      label.textContent = "copiado";
      copyBtn.classList.add("copied");
    } catch {
      label.textContent = "não foi possível copiar";
    }

    timer = setTimeout(() => {
      label.textContent = "copiar";
      copyBtn.classList.remove("copied");
    }, 1800);
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");

    if (id === "#") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }

    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  });
});