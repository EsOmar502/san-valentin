document.addEventListener("DOMContentLoaded", () => {

  const questionContainer = document.querySelector(".question-container");
  const resultContainer = document.querySelector(".result-container");
  const gifResult = document.querySelector(".gif-result");
  const heartLoader = document.querySelector(".cssload-main");
  const yesBtn = document.querySelector(".js-yes-btn");
  const noBtn = document.querySelector(".js-no-btn");
  const bgMusic = document.getElementById("bg-music");

  bgMusic.volume = 0.8;

  // 👇 Iniciar música en la PRIMERA interacción real
  const startMusic = () => {
    bgMusic.play().catch(() => {});
    document.removeEventListener("click", startMusic);
  };

  document.addEventListener("click", startMusic);

  // Botón NO se mueve
  noBtn.addEventListener("mouseover", () => {
    const newX = Math.random() * (window.innerWidth - 100);
    const newY = Math.random() * (window.innerHeight - 50);

    noBtn.style.position = "fixed";
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
  });

  // Botón YES
  yesBtn.addEventListener("click", () => {

    questionContainer.style.display = "none";
    heartLoader.style.display = "block";

    setTimeout(() => {
      heartLoader.style.display = "none";
      resultContainer.style.display = "block";
      gifResult.play();
    }, 3000);
  });

});
