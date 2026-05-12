const tips = [
  "Usa nombres de variables descriptivos.",
  "Divide tu código en funciones pequeñas.",
  "Comenta solo lo necesario, el código debe ser claro.",
  "Aprende a usar Git y GitHub.",
  "Prueba tu código con diferentes casos.",
  "Mantén tu código limpio y ordenado."
];

const btnTip = document.getElementById("btnTip");
const container = document.getElementById("cards-container");

function createCard(text) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.textContent = text;
  container.appendChild(card);
}

btnTip.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * tips.length);
  createCard(tips[randomIndex]);
});
