document.addEventListener("DOMContentLoaded", () => {
  const particleContainer = document.createElement("div");
  particleContainer.className = "gold-particles";
  document.body.appendChild(particleContainer);

  function createParticle() {
    const particle = document.createElement("span");
    particle.className = "gold-particle";

    particle.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 6 + 3;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.animationDuration = Math.random() * 3 + 3 + "s";

    particleContainer.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 6000);
  }
  setInterval(createParticle, 150);
});

