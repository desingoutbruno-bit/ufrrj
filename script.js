// Demonstração local: nenhum dado é enviado, salvo ou armazenado.
document.getElementById("demo-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("feedback").textContent =
    "Demonstração concluída. Nenhum dado foi enviado ou armazenado.";
  event.currentTarget.reset();
});
