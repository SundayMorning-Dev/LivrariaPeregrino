const wrapper = document.getElementById("carouselWrapper");
const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let isDragging = false;
let startX;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID;

function getScrollAmount() {
  const card = track.firstElementChild;
  const cardWidth = card.getBoundingClientRect().width;
  const gap = 32;
  return cardWidth + gap;
}

function maxScroll() {
  return -(track.scrollWidth - wrapper.clientWidth);
}

nextBtn.addEventListener("click", () => {
  currentTranslate = Math.max(
    currentTranslate - getScrollAmount(),
    maxScroll(),
  );
  prevTranslate = currentTranslate;
  setTransform();
});

prevBtn.addEventListener("click", () => {
  currentTranslate = Math.min(currentTranslate + getScrollAmount(), 0);
  prevTranslate = currentTranslate;
  setTransform();
});

wrapper.addEventListener("mousedown", dragStart);
wrapper.addEventListener("touchstart", dragStart, { passive: true });
window.addEventListener("mousemove", dragMove);
window.addEventListener("touchmove", dragMove, { passive: true });
window.addEventListener("mouseup", dragEnd);
window.addEventListener("touchend", dragEnd);

function dragStart(e) {
  isDragging = true;
  startX = e.type.includes("mouse") ? e.pageX : e.touches.clientX;
  track.style.transition = "none";
  animationID = requestAnimationFrame(animation);
}

function dragMove(e) {
  if (!isDragging) return;
  const currentX = e.type.includes("mouse") ? e.pageX : e.touches.clientX;
  const moveX = currentX - startX;
  currentTranslate = prevTranslate + moveX;

  if (currentTranslate > 0) currentTranslate = currentTranslate * 0.3;
  if (currentTranslate < maxScroll()) {
    currentTranslate = maxScroll() + (currentTranslate - maxScroll()) * 0.3;
  }
}

function dragEnd() {
  if (!isDragging) return;
  isDragging = false;
  cancelAnimationFrame(animationID);
  track.style.transition = "transform 0.3s ease-out";

  if (currentTranslate > 0) currentTranslate = 0;
  if (currentTranslate < maxScroll()) currentTranslate = maxScroll();

  prevTranslate = currentTranslate;
  setTransform();
}

function animation() {
  setTransform();
  if (isDragging) requestAnimationFrame(animation);
}

function setTransform() {
  track.style.transform = `translateX(${currentTranslate}px)`;
}

track.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (Math.abs(currentTranslate - prevTranslate) > 5) {
      e.preventDefault();
    }
  });
});

window.addEventListener("resize", () => {
  if (currentTranslate < maxScroll()) {
    currentTranslate = maxScroll();
    prevTranslate = currentTranslate;
    setTransform();
  }
});

const capaVideo = document.getElementById("capa-video");
const btnPlay = document.getElementById("btn-play-vermelho");
const videoJornada = document.getElementById("video-jornada");

// Função que esconde a capa e inicia o vídeo
function iniciarVideo() {
  capaVideo.classList.add("hidden"); // Esconde o botão e o fundo escuro
  videoJornada.play(); // Dá play no vídeo
}

// Escuta o clique no botão vermelho ou na própria área escura
btnPlay.addEventListener("click", iniciarVideo);
capaVideo.addEventListener("click", iniciarVideo);
