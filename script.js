// Enhanced audio handling
const song = document.getElementById("birthdaySong");
let isPlaying = false;

function playSong() {
  if (isPlaying) {
    song.pause();
    document.querySelector(".music-btn").textContent = "🎶 Play Song";
    isPlaying = false;
  } else {
    song.play().catch(console.log);
    document.querySelector(".music-btn").textContent = "⏸️ Pause Song";
    isPlaying = true;
  }
}

// Enhanced card functionality
function openCard() {
  document.getElementById("birthdayCard").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCard() {
  document.getElementById("birthdayCard").classList.remove("show");
  document.body.style.overflow = "auto";
}

// Enhanced slideshow
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");
const dots = document.getElementsByClassName("dot");

function showSlides(n) {
  // wrap around properly
  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;

  // hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active-slide");
  }

  // deactivate all dots
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  // show current slide + activate dot
  slides[slideIndex].classList.add("active-slide");
  dots[slideIndex].classList.add("active");
}

function plusSlides(n) {
  slideIndex += n;
  showSlides(slideIndex);
}

function currentSlide(n) {
  slideIndex = n; // FIXED: no more -1 confusion
  showSlides(slideIndex);
}

// Auto-advance slideshow
setInterval(() => {
  slideIndex++;
  showSlides(slideIndex);
}, 4000);

// Show the first slide on load
showSlides(slideIndex);

// Auto-advance slideshow
setInterval(() => {
  slideIndex++;
  showSlides(slideIndex);
}, 4000);

// Enhanced balloon creation
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.className = "balloon";

  // Random horizontal position but avoid edges
  balloon.style.left = 5 + Math.random() * 90 + "vw";

  // Softer, nicer balloon colors
  const colors = ["#ff4da6", "#ff80bf", "#ffd700", "#66ccff", "#ff6666"];
  balloon.style.background = colors[Math.floor(Math.random() * colors.length)];

  // Different sizes for variety
  const size = 60 + Math.random() * 40;
  balloon.style.width = size + "px";
  balloon.style.height = size * 1.3 + "px";

  // Floating speed
  balloon.style.animationDuration = 10 + Math.random() * 6 + "s";

  document.getElementById("balloons").appendChild(balloon);

  // Remove balloon after animation
  setTimeout(() => balloon.remove(), 18000);
}

// Fewer balloons = less messy
setInterval(createBalloon, 2000);

// Enhanced floating photos
const photoUrls = [
  "j1.jpg",
  "j2.jpg",
  "j3.jpg",
  "j6.jpg",
  "j7.jpg",
  "j8.jpg",
  "j10.jpg",
];

function createFloatingPhoto() {
  const photo = document.createElement("img");
  photo.src = photoUrls[Math.floor(Math.random() * photoUrls.length)];
  photo.className = "floating-photo";
  photo.style.top = Math.random() * 70 + 15 + "vh";
  photo.style.left = Math.random() * 80 + 10 + "vw";
  photo.style.animationDuration = 10 + Math.random() * 8 + "s";
  photo.style.animationDelay = Math.random() * 3 + "s";
  document.getElementById("floating-photos").appendChild(photo);
}

for (let i = 0; i < 6; i++) {
  setTimeout(() => createFloatingPhoto(), i * 1000);
}

// Enhanced fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Firework {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.particles = [];

    const particleCount = window.innerWidth < 768 ? 30 : 60;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: x,
        y: y,
        dx:
          Math.cos((i * Math.PI * 2) / particleCount) * (Math.random() * 4 + 3),
        dy:
          Math.sin((i * Math.PI * 2) / particleCount) * (Math.random() * 4 + 3),
        life: 120,
        maxLife: 120,
      });
    }
  }

  update() {
    this.particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      p.dy += 0.08;
      p.life--;
    });
    this.particles = this.particles.filter((p) => p.life > 0);
  }

  draw(ctx) {
    this.particles.forEach((p) => {
      const alpha = p.life / p.maxLife;
      ctx.fillStyle = this.color.replace("1)", `${alpha})`);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

let fireworks = [];

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((f) => {
    f.update();
    f.draw(ctx);
  });

  fireworks = fireworks.filter((f) => f.particles.length > 0);
  requestAnimationFrame(animate);
}

animate();

// Auto fireworks
setInterval(() => {
  const x = Math.random() * canvas.width;
  const y = (Math.random() * canvas.height) / 2;
  const color = `hsla(${Math.random() * 360}, 100%, 60%, 1)`;
  fireworks.push(new Firework(x, y, color));
}, 2000);

// Enhanced click interactions
document.body.addEventListener("click", (e) => {
  const color = `hsla(${Math.random() * 360}, 100%, 60%, 1)`;
  fireworks.push(new Firework(e.clientX, e.clientY, color));

  // Pop balloons on click
  const balloons = document.getElementsByClassName("balloon");
  for (let balloon of balloons) {
    const rect = balloon.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 60) {
      balloon.style.animation = "none";
      balloon.style.transform = "scale(0)";
      setTimeout(() => balloon.remove(), 200);

      // Create pop effect
      for (let i = 0; i < 5; i++) {
        const spark = document.createElement("div");
        spark.style.position = "fixed";
        spark.style.left = rect.left + rect.width / 2 + "px";
        spark.style.top = rect.top + rect.height / 2 + "px";
        spark.style.width = "6px";
        spark.style.height = "6px";
        spark.style.borderRadius = "50%";
        spark.style.background = balloon.style.background;
        spark.style.pointerEvents = "none";
        spark.style.zIndex = "3000";
        document.body.appendChild(spark);

        const angle = (i / 5) * Math.PI * 2;
        const velocity = 3;
        let x = 0,
          y = 0;

        const moveInterval = setInterval(() => {
          x += Math.cos(angle) * velocity;
          y += Math.sin(angle) * velocity + 0.2;
          spark.style.transform = `translate(${x}px, ${y}px)`;
          spark.style.opacity -= 0.05;

          if (spark.style.opacity <= 0) {
            spark.remove();
            clearInterval(moveInterval);
          }
        }, 16);
      }
      break;
    }
  }
});

// Enhanced mouse trail effect
document.addEventListener("mousemove", (e) => {
  if (Math.random() > 0.7) {
    const star = document.createElement("div");
    star.style.position = "fixed";
    star.style.left = e.clientX + "px";
    star.style.top = e.clientY + "px";
    star.style.width = Math.random() * 6 + 4 + "px";
    star.style.height = star.style.width;
    star.style.borderRadius = "50%";
    star.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
    star.style.pointerEvents = "none";
    star.style.zIndex = "3000";
    star.style.opacity = "1";
    star.style.transform = "translate(-50%, -50%)";
    star.style.boxShadow = `0 0 10px ${star.style.background}`;
    document.body.appendChild(star);

    let opacity = 1;
    let scale = 1;

    const fadeInterval = setInterval(() => {
      opacity -= 0.03;
      scale += 0.02;
      star.style.opacity = opacity;
      star.style.transform = `translate(-50%, -50%) scale(${scale})`;

      if (opacity <= 0) {
        star.remove();
        clearInterval(fadeInterval);
      }
    }, 16);
  }
});

// Enhanced confetti function
function launchConfetti() {
  const confettiCount = window.innerWidth < 768 ? 100 : 200;
  const colors = [
    "#ff4da6",
    "#ff80bf",
    "#ffb3d9",
    "#a18cd1",
    "#fbc2eb",
    "#fad0c4",
  ];

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = Math.random() * 8 + 4 + "px";
    confetti.style.height = Math.random() * 8 + 4 + "px";
    confetti.style.background =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-20px";
    confetti.style.opacity = "1";
    confetti.style.zIndex = "3000";
    confetti.style.pointerEvents = "none";
    confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(confetti);

    let top = -20;
    let left = parseFloat(confetti.style.left);
    let rotation = Math.random() * 360;
    const speedX = (Math.random() - 0.5) * 8;
    const speedY = Math.random() * 6 + 3;
    const rotationSpeed = (Math.random() - 0.5) * 10;

    const fall = setInterval(() => {
      top += speedY;
      left += speedX;
      rotation += rotationSpeed;

      confetti.style.top = top + "px";
      confetti.style.left = left + "px";
      confetti.style.transform = `rotate(${rotation}deg)`;
      confetti.style.opacity -= 0.008;

      if (top > window.innerHeight + 50 || confetti.style.opacity <= 0) {
        confetti.remove();
        clearInterval(fall);
      }
    }, 16);
  }
}

// Create floating particles background
function createParticles() {
  const particlesContainer = document.querySelector(".particles");
  const particleCount = window.innerWidth < 768 ? 30 : 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particle.style.animationDuration = 6 + Math.random() * 4 + "s";
    particlesContainer.appendChild(particle);
  }
}

createParticles();

// Show surprise gift after 8 seconds
setTimeout(() => {
  const gift = document.getElementById("surpriseGift");
  gift.classList.add("show");
}, 8000);

// Open gift → hide gift box & show image
function openGift() {
  const gift = document.getElementById("surpriseGift");
  gift.classList.add("opened");
}

// Close gift → hide image & show gift box again
function closeGift() {
  const gift = document.getElementById("surpriseGift");
  gift.classList.remove("opened");
}

// Enhanced touch support for mobile
if ("ontouchstart" in window) {
  let touchStartTime;

  document.addEventListener("touchstart", (e) => {
    touchStartTime = Date.now();
  });

  document.addEventListener("touchend", (e) => {
    if (Date.now() - touchStartTime < 200) {
      const touch = e.changedTouches[0];
      const color = `hsla(${Math.random() * 360}, 100%, 60%, 1)`;
      fireworks.push(new Firework(touch.clientX, touch.clientY, color));
    }
  });
}

// Keyboard accessibility
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCard();
  } else if (e.key === " ") {
    e.preventDefault();
    playSong();
  } else if (e.key === "Enter") {
    if (!document.getElementById("birthdayCard").classList.contains("show")) {
      openCard();
      launchConfetti();
    }
  }
});

// Performance optimization for low-end devices
const isLowEndDevice =
  navigator.hardwareConcurrency < 4 ||
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

if (isLowEndDevice) {
  // Reduce animation frequency
  document.documentElement.style.setProperty("--animation-speed", "0.5");

  // Limit fireworks on mobile
  const originalFireworkInterval = 2000;
  setInterval(
    () => {
      if (fireworks.length < 3) {
        const x = Math.random() * canvas.width;
        const y = (Math.random() * canvas.height) / 2;
        const color = `hsla(${Math.random() * 360}, 100%, 60%, 1)`;
        fireworks.push(new Firework(x, y, color));
      }
    },
    isLowEndDevice ? originalFireworkInterval * 2 : originalFireworkInterval
  );
}

// Preload images for better performance
const preloadImages = [
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=400&h=300&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=300&fit=crop&auto=format",
];

preloadImages.forEach((src) => {
  const img = new Image();
  img.src = src;
});

console.log("🎉 Happy Birthday Janu! 🎂 Made with ❤️");
