const LINE_URL = "";

const modal = document.querySelector("[data-modal]");
const modalPanel = modal?.querySelector(".modal__panel");
const modalTitle = document.querySelector("#modal-title");
const modalBody = document.querySelector("#modal-body");
const fixedCta = document.querySelector(".fixed-cta");
let lastFocusedElement = null;

const fallback = {
  title: "LINE公式アカウントは準備中です",
  body:
    "公式LINEのURLが確定したら、このCTAから直接遷移できるようにします。現時点では @yagen の先行登録案内エリアとして設置しています。",
};

function openModal(title = fallback.title, body = fallback.body) {
  if (!modal || !modalPanel || !modalTitle || !modalBody) return;

  lastFocusedElement = document.activeElement;
  modalTitle.textContent = title;
  modalBody.textContent = body;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalPanel.focus();
}

function closeModal() {
  if (!modal) return;

  modal.hidden = true;
  document.body.classList.remove("modal-open");

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function handleAction(button) {
  if (button.dataset.action === "line") {
    if (LINE_URL) {
      window.location.href = LINE_URL;
      return;
    }

    openModal();
    return;
  }

  openModal(button.dataset.modalTitle, button.dataset.modalBody);
}

document.querySelectorAll("[data-action], [data-modal-title]").forEach((button) => {
  button.addEventListener("click", () => handleAction(button));
});

document.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeModal();
  }
});

function updateFixedCta() {
  if (!fixedCta) return;

  const threshold = Math.min(720, window.innerHeight * 0.72);
  fixedCta.classList.toggle("is-visible", window.scrollY > threshold);
}

updateFixedCta();
window.addEventListener("scroll", updateFixedCta, { passive: true });
window.addEventListener("resize", updateFixedCta);
