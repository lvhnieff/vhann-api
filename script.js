
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});

function runDemo() {
  const input = document.getElementById("demoText");
  const result = document.getElementById("demoResult");

  if (!input || !result) return;

  const text = input.value;

  const response = {
    status: "success",
    endpoint: "/api/v1/text/uppercase",
    input: text,
    output: text.toUpperCase(),
    note: "Browser demo only - backend belum terhubung."
  };

  result.textContent = JSON.stringify(response, null, 2);
}
