
/* =================================
   CUSTOM STAR CURSOR
================================= */

const cursor = document.querySelector(".cursor-star");

const canUseCustomCursor =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (cursor && canUseCustomCursor) {

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  let currentX = mouseX;
  let currentY = mouseY;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.opacity = "1";
  });

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });

  function animateCursor() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;

    cursor.style.left = `${currentX}px`;
    cursor.style.top = `${currentY}px`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Interactive element hover response

  document.addEventListener("mouseover", (event) => {
    const target = event.target.closest(
      "a, button, .interactive"
    );

    cursor.classList.toggle("cursor-hover", !!target);
  });

} else if (cursor) {
  cursor.remove();
}
