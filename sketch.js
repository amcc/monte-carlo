let circleSize = 1;
let divisions = 3;
let halfNeedle = 0;

let inCircleCount = 0;
let dropCount = 0;

let pi;
const UPDATE_INTERVAL = 1000000; // Update DOM every x drops
const DROPS_PER_FRAME = 1000000; // Balance throughput vs draw cost
const DRAW_INTERVAL = DROPS_PER_FRAME / 100; // Dont draw every drop
// const UPDATE_INTERVAL = 1; // Update DOM every 1 DROP
// const DROPS_PER_FRAME = 1; // Balance throughput vs draw cost
// const DRAW_INTERVAL = DROPS_PER_FRAME / 1; // Draw every frame

const minDim = Math.min(window.innerWidth, window.innerHeight);
await createCanvas(minDim / 2, minDim / 2);

// Precompute geometry once to avoid repeated sqrt/min work per drop
const centreX = width / 2;
const centreY = height / 2;
// Radius must match the current canvas size; the canvas is minDim/2, so use width/2
const radius = Math.min(width, height) / 2;
const radiusSq = radius * radius;

const IN_COLOR = [0, 255, 0];
const OUT_COLOR = [255, 0, 255];

noFill();
background(0);

Q5.draw = function () {
  noStroke();
  for (let i = 0; i < DROPS_PER_FRAME; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;

    const inCircle = dropInCircle(x, y);
    dropCount++;
    if (inCircle) inCircleCount++;

    if (i % DRAW_INTERVAL === 0) {
      fill(inCircle ? IN_COLOR : OUT_COLOR);
      strokeWeight(1);
      circle(x, y, circleSize);
    }
  }
  if (dropCount % UPDATE_INTERVAL === 0) {
    updateUI();
  }
  drawCircle();
};

function calculatePi() {
  const r = minDim / 2;
  // area of circle = pi x r * r
  // area of square = (2r) * (2r) = 4r^2
  // ratio:  pi * r * r / 4 * r * r = pi / 4

  return (inCircleCount / dropCount) * 4;
}

function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function updateUI() {
  pi = calculatePi();
  document.getElementById("needle-count").innerText = formatNumber(dropCount);
  document.getElementById("crossing-count").innerText =
    formatNumber(inCircleCount);
  document.getElementById("pi-value").innerText = pi.toFixed(10);
  document.getElementById("frame-rate").innerText = frameRate().toFixed(2);

  document.getElementById("drops-per-frame").innerText =
    formatNumber(DROPS_PER_FRAME);
  document.getElementById("drops-drawn").innerText =
    "1 in every " + formatNumber(DRAW_INTERVAL);
}

function drawCircle(x, y) {
  noFill();
  stroke(255);
  strokeWeight(1);
  circle(centreX, centreY, radius * 2);
}

function dropInCircle(x, y) {
  const dx = x - centreX;
  const dy = y - centreY;
  return dx * dx + dy * dy <= radiusSq;
}
