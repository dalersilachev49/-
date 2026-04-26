function openLetter() {
  let envelope = document.getElementById("envelope");
  let letter = document.getElementById("letter");

  if (!envelope || !letter) return;

  envelope.style.transform = "rotateX(90deg)";
  envelope.style.opacity = "0";

  setTimeout(() => {
    envelope.style.display = "none";
    letter.style.display = "block";
    typeText();
    createHearts();
  }, 800);
}

/* ✍️ печать текста */
const message = "Спасибо тебе за жизнь, за заботу и тепло. Я тебя очень люблю ❤️";

function typeText() {
  let text = document.getElementById("text");
  if (!text) return;

  let i = 0;
  text.innerHTML = "";

  function typing() {
    if (i < message.length) {
      text.innerHTML += message[i];
      i++;
      setTimeout(typing, 40);
    }
  }

  typing();
}

/* ❤️ сердечки */
function createHearts() {
  const container = document.getElementById("hearts");
  if (!container) return;

  setInterval(() => {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "600px";

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }, 300);
}