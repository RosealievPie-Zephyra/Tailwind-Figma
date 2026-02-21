document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("submitBtn");

  const email = document.querySelector(".email-input");
  const first = document.querySelector(".input-field-1");
  const last = document.querySelector(".input-field-2");
  const pass = document.querySelector(".input-field-3");

  btn.addEventListener("click", () => {
    if (
      email.value.trim() === "" ||
      first.value.trim() === "" ||
      last.value.trim() === "" ||
      pass.value.trim() === ""
    ) {
      alert("Form belum diisi");
    } else {
      const checkbox = document.getElementById("agree");
      if (!checkbox.checked) {
        alert("Harus setuju Terms & Conditions dulu");
        return;
      }
      alert("Selamat anda telah signup");
    }
  });
});