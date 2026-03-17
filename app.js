function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  toast.classList.add("visible");
  setTimeout(() => {
    toast.classList.remove("visible");
    toast.classList.add("hidden");
  }, 2000);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied`);
  } catch {
    showToast(`Unable to copy ${label.toLowerCase()}`);
  }
}

function setupQuickActions() {
  const email = "santhoshkumarofficial0@gmail.com";
  const phone = "+91 9080315784";

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => copyText(email, "Email"));
  }

  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", () => copyText(phone, "Phone"));
  }

  const printBtn = document.getElementById("print-resume-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  const root = document.documentElement;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const getSeconds = () => {
    const raw = getComputedStyle(root).getPropertyValue("--bg-anim-duration").trim();
    const match = raw.match(/^(\d+(?:\.\d+)?)s$/);
    return match ? parseFloat(match[1]) : 18;
  };
  const setSeconds = (seconds) => {
    const s = clamp(seconds, 6, 60);
    root.style.setProperty("--bg-anim-duration", `${s}s`);
    showToast(`Background speed: ${s}s`);
  };

  const slowerBtn = document.getElementById("bg-slower-btn");
  if (slowerBtn) {
    slowerBtn.addEventListener("click", () => setSeconds(getSeconds() + 4));
  }

  const fasterBtn = document.getElementById("bg-faster-btn");
  if (fasterBtn) {
    fasterBtn.addEventListener("click", () => setSeconds(getSeconds() - 4));
  }
}

function initApp() {
  setupQuickActions();
}

document.addEventListener("DOMContentLoaded", initApp);

