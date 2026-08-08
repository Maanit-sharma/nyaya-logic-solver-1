/* ============================================================
   HOME PAGE — 3D INTERACTIVITY
   Mouse-driven parallax tilt for the hero scene and info cards.
   Pure vanilla JS, no dependencies.
   ============================================================ */

(function () {
  const scene = document.getElementById("heroScene");
  const cube = document.getElementById("cube");

  if (scene && cube) {
    let rotX = -18, rotY = 25;
    let targetX = rotX, targetY = rotY;

    scene.addEventListener("mousemove", (e) => {
      const rect = scene.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      targetY = 25 + px * 40;
      targetX = -18 - py * 30;
    });

    scene.addEventListener("mouseleave", () => {
      targetX = -18;
      targetY = 25;
    });

    function animateCube() {
      rotX += (targetX - rotX) * 0.06;
      rotY += (targetY - rotY) * 0.06;
      cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      requestAnimationFrame(animateCube);
    }
    animateCube();
  }

  // Tilt effect for info cards on mouse move
  const tiltCards = document.querySelectorAll(".tilt-card");
  tiltCards.forEach((card) => {
    const inner = card.querySelector(".info-card-inner");
    if (!inner) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = px * 6;
      const rotateX = -py * 6;
      inner.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;
    });

    card.addEventListener("mouseleave", () => {
      inner.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  });
})();
