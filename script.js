// ---------- PAGE 1 ----------
document.addEventListener("DOMContentLoaded", () => {
  const greeting = document.getElementById("greeting");
  const birthday = document.getElementById("birthday");
  const teddy = document.getElementById("teddy");

  if (greeting) {
    setTimeout(() => {
      greeting.style.opacity = 0;
      setTimeout(() => {
        greeting.style.display = "none";
        birthday.classList.remove("hidden");
        birthday.style.display = "block";
        birthday.style.opacity = 1;
        launchConfetti();

        setTimeout(() => {
          birthday.style.opacity = 0;
          setTimeout(() => {
            birthday.style.display = "none";
            teddy.classList.remove("hidden");
            teddy.style.display = "block";
          }, 800);
        }, 3000);
      }, 800);
    }, 2000);

    teddy?.addEventListener("click", () => {
      document.body.style.transition = "opacity 0.8s ease";
      document.body.style.opacity = 0;
      setTimeout(() => {
        window.location.href = "./photos.html";
      }, 800);
    });
  }

  // ---------- PAGE 2 SLIDESHOW ----------
  const slideshow = document.getElementById("slideshow");
  if (slideshow) {
    const photos = [
      "photos/ana1.png", "photos/ana2.png", "photos/ana3.png", "photos/ana4.png",
      "photos/ana5.png", "photos/ana6.png", "photos/ana7.png", "photos/ana8.png",
      "photos/ana9.png", "photos/ana10.png", "photos/ana11.png", "photos/ana12.jpg",
      "photos/ana13.jpg", "photos/ana14.jpg", "photos/ana15.jpg", "photos/ana16.jpg",
      "photos/ana17.jpg", "photos/ana18.jpg", "photos/ana19.jpg", "photos/ana20.jpg",
      "photos/ana21.jpg", "photos/ana22.jpg", "photos/ana23.jpg", "photos/ana24.jpg",
      "photos/ana25.jpg", "photos/ana26.jpg", "photos/ana27.jpg", "photos/ana28.jpg",
      "photos/ana29.jpg", "photos/ana30.jpg", "photos/ana31.jpg", "photos/ana32.jpg",
      "photos/ana33.jpg", "photos/ana34.jpg", "photos/ana35.jpg", "photos/ana36.jpg", 
        "photos/ana37.jpg", "photos/ana38.jpg", "photos/ana39.png", "photos/ana40.png",
        "photos/ana41.png", "photos/ana42.png", "photos/ana43.png", "photos/ana44.png",
        "photos/ana45.png", "photos/ana46.png", "photos/ana47.png", "photos/ana48.png",
        "photos/ana49.jpg", "photos/ana50.png",
    ];

    photos.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      if (i === 0) img.classList.add("show");
      slideshow.appendChild(img);
    });

    const slides = document.querySelectorAll(".slideshow-container img");
    let index = 0;
    const speed = 200; // time per image in ms

    setInterval(() => {
      slides[index].classList.remove("show");
      index = (index + 1) % slides.length; // loop back to first
      slides[index].classList.add("show");
      // keep final message visible all the time
      document.getElementById("finalMsg").classList.remove("hidden");
    }, speed);
  }
});

// ---------- CONFETTI ----------
function launchConfetti() {
  const duration = 2 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
