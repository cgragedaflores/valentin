const respuesta = document.getElementById("respuesta");
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");
const tulipBg = document.querySelector(".tulip-bg");

const mensajesNo = [
  "¿Segura? Puedo traer más tulipanes 🌷",
  "Piensa en la sorpresa 😌",
  "Te invito un postre si dices que sí 🍰",
  "Ok, pero me debes un abrazo 🤍"
];

let noCount = 0;

btnSi.addEventListener("click", () => {
  respuesta.textContent = "¡Siii! Prometo hacerte muy feliz este San Valentín 💖";
  btnSi.disabled = true;
  btnNo.style.display = "none";

  const message = encodeURIComponent(
    "¡Dijo que sí! 💖 ¿Quieres ser mi San Valentín?"
  );
  const phone = "34608695046";
  const waUrl = `https://wa.me/${phone}?text=${message}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
});

btnNo.addEventListener("click", () => {
  const mensaje = mensajesNo[noCount % mensajesNo.length];
  respuesta.textContent = mensaje;
  noCount += 1;

  const scale = Math.min(1.1 + noCount * 0.04, 1.3);
  btnSi.style.transform = `scale(${scale})`;
});

const tulipCount = 24;
for (let i = 0; i < tulipCount; i += 1) {
  const tulip = document.createElement("span");
  tulip.textContent = "🌷";
  tulip.style.left = `${Math.random() * 100}%`;
  tulip.style.animationDelay = `${Math.random() * 12}s`;
  tulip.style.fontSize = `${1.2 + Math.random() * 1.4}rem`;
  tulip.style.filter = `hue-rotate(${Math.random() * 320}deg)`;
  tulipBg.appendChild(tulip);
}
