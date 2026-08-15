document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");
  const alertBox = document.getElementById("alertBox");

  if (!registerForm) return;

  // Hapus action atribut jika ada agar tidak reload/redirect ke URL Worker
  registerForm.removeAttribute("action");

  registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const submitBtn = registerForm.querySelector("button[type='submit']");

    if (!fullName || !email || !password) {
      if (alertBox) {
        alertBox.className = "alert alert-danger mt-3";
        alertBox.innerText = "Semua kolom harus diisi!";
        alertBox.classList.remove("d-none");
      }
      return;
    }

    try {
      submitBtn.disabled = true;
      submitBtn.innerText = "Memproses Pendaftaran...";

      const response = await fetch(`${CONFIG.API_BASE_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password })
      });

      const result = await response.json();

      if (response.ok && result.status === "success") {
        localStorage.setItem("pdf_master_access_token", result.data.token);
        if (alertBox) {
          alertBox.className = "alert alert-success mt-3";
          alertBox.innerText = "Pendaftaran berhasil! Mengalihkan ke dashboard...";
          alertBox.classList.remove("d-none");
        }
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1200);
      } else {
        if (alertBox) {
          alertBox.className = "alert alert-danger mt-3";
          alertBox.innerText = result.message || "Gagal melakukan pendaftaran.";
          alertBox.classList.remove("d-none");
        }
        submitBtn.disabled = false;
        submitBtn.innerText = "Daftar Akun Baru";
      }
    } catch (err) {
      console.error(err);
      if (alertBox) {
        alertBox.className = "alert alert-danger mt-3";
        alertBox.innerText = "Gagal terhubung ke API Worker.";
        alertBox.classList.remove("d-none");
      }
      submitBtn.disabled = false;
      submitBtn.innerText = "Daftar Akun Baru";
    }
  });
});
