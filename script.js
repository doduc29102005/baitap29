const carousel = document.getElementById("carousel");
const faces = document.querySelectorAll(".face");
const speedControl = document.getElementById("speed");

let angle = 0;
let speed = 5;
let direction = 1;
let interval;

// sắp xếp 6 mặt
faces.forEach((face, i) => {
    face.style.transform = `rotateY(${i * 60}deg) translateZ(380px)`;

    face.addEventListener("mouseenter", stop);
    face.addEventListener("mouseleave", start);
});

// quay
function start() {
    stop();
    interval = setInterval(() => {
        speed = speedControl.value;
        angle += direction * speed * 0.2;
        carousel.style.transform = `rotateY(${angle}deg)`;
    }, 20);
}

// dừng
function stop() {
    clearInterval(interval);
}

// đảo chiều
function reverse() {
    direction *= -1;
}

// chạy ban đầu
start();
