
const API_BASE_URL = "https://GANTI_DENGAN_URL_WORKER.workers.dev";

document.getElementById("year").textContent =
  new Date().getFullYear();

async function runDemo() {
  const input = document.getElementById("demoText");
  const result = document.getElementById("demoResult");
  const text = input.value.trim();

  if (!text) {
    result.textContent = "Masukkan teks terlebih dahulu.";
    return;
  }

  result.textContent = "Memproses...";

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/text/uppercase?text=${encodeURIComponent(text)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request gagal");
    }

    result.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    result.textContent = "Error: " + error.message;
  }
}
