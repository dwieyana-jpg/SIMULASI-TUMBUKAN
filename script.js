const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 700;
canvas.height = 250;

// =====================
// LOAD GAMBAR
// =====================
const bola1 = new Image();
const bola2 = new Image();

bola1.src = "bola1.png";
bola2.src = "bola2.png";

let imgReady1 = false;
let imgReady2 = false;

bola1.onload = () => imgReady1 = true;
bola2.onload = () => imgReady2 = true;

// =====================
let x1, x2, v1, v2, m1, m2, e, speed;
let tumbuk = false;
let animasiId;

let efekAktif = false;
let efekTimer = 0;

let rot1 = 0;
let rot2 = 0;

// TRAIL
let trail1 = [];
let trail2 = [];

const size = 50;

// =====================
function mulai() {

  m1 = +document.getElementById("m1").value;
  v1 = +document.getElementById("v1").value;
  m2 = +document.getElementById("m2").value;
  v2 = +document.getElementById("v2").value;
  e = +document.getElementById("e").value;
  speed = +document.getElementById("mode").value;

  if (e < 0) e = 0;
  if (e > 1) e = 1;

  updateJenisTumbukan();

  x1 = 150;
  x2 = 550;

  rot1 = 0;
  rot2 = 0;

  trail1 = [];
  trail2 = [];

  tumbuk = false;
  efekAktif = false;

  if (animasiId) cancelAnimationFrame(animasiId);

  animate();
}

// =====================
function updateJenisTumbukan() {
  let teks = "";
  if (e === 1) teks = "Lenting Sempurna";
  else if (e === 0) teks = "Tidak Lenting Sama Sekali";
  else teks = "Lenting Sebagian";

  document.getElementById("jenisTumbukan").innerHTML =
    "Jenis: <b>" + teks + "</b>";
}

// =====================
function drawLabel(text, x, y) {
  ctx.fillStyle = "black";
  ctx.font = "bold 16px Arial";
  ctx.textAlign = "center";
  ctx.fillText(text, x, y);
}

// =====================
function drawBall(img, ready, x, y, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  if (ready) {
    ctx.drawImage(img, -size/2, -size/2, size, size);
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, size/2, 0, Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  ctx.restore();
}

// =====================
function drawArrow(x, y, v, color) {
  if (Math.abs(v) < 0.05) return;

  let panjang = Math.abs(v) * 15;
  if (panjang < 10) panjang = 10;

  let arah = v >= 0 ? 1 : -1;

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + arah * panjang, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + arah * panjang, y);
  ctx.lineTo(x + arah * panjang - arah * 6, y - 5);
  ctx.lineTo(x + arah * panjang - arah * 6, y + 5);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.fillStyle = "black";
  ctx.fillText(v.toFixed(1), x - 10, y - 10);
}

// =====================
// TRAIL HALUS
// =====================
function drawTrail(trail, color) {
  for (let i = 0; i < trail.length; i++) {
    let alpha = i / trail.length;

    ctx.globalAlpha = alpha * 0.4;
    ctx.beginPath();
    ctx.arc(trail[i], 120, 5, 0, Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// =====================
function drawWatermark() {
  ctx.save();
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = "black";
  ctx.font = "10px Arial";

  ctx.translate(canvas.width/2, canvas.height/2);
  ctx.rotate(0);

  ctx.textAlign = "center";
  ctx.fillText("© 2026 Dwi Yono, S.Pd", 0, 100);
  ctx.fillText("Guru Fisika SMAN 1 KARANGANYAR", 0, 125);

  ctx.restore();
}

// =====================
function drawEfek() {
  if (!efekAktif) return;

  ctx.save();
  ctx.globalAlpha = 0.4;

  ctx.beginPath();
  ctx.arc((x1 + x2)/2, 120, 30 + efekTimer*2, 0, Math.PI*2);
  ctx.fillStyle = "yellow";
  ctx.fill();

  ctx.restore();

  efekTimer++;
  if (efekTimer > 10) {
    efekAktif = false;
    efekTimer = 0;
  }
}

// =====================
function tumbukan() {
  let v1a = v1;
  let v2a = v2;

  let v1b = ((m1 - e*m2)*v1a + (1+e)*m2*v2a)/(m1+m2);
  let v2b = ((m2 - e*m1)*v2a + (1+e)*m1*v1a)/(m1+m2);

  v1 = v1b;
  v2 = v2b;

  efekAktif = true;
  efekTimer = 0;

  let p_awal = m1*v1a + m2*v2a;
  let p_akhir = m1*v1 + m2*v2;

  document.getElementById("info").innerHTML =
    "Momentum awal: " + p_awal.toFixed(2) +
    " | Momentum akhir: " + p_akhir.toFixed(2);
}

// =====================
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let offset = efekAktif ? (Math.random() - 0.5)*5 : 0;

  // ROTASI
  rot1 += v1 * 0.05;
  rot2 += v2 * 0.05;

  // TRAIL
  trail1.push(x1);
  trail2.push(x2);

  if (trail1.length > 30) trail1.shift();
  if (trail2.length > 30) trail2.shift();

  drawTrail(trail1, "red");
  drawTrail(trail2, "blue");

  // BOLA
  drawBall(bola1, imgReady1, x1 + offset, 120, rot1, "red");
  drawBall(bola2, imgReady2, x2 - offset, 120, rot2, "blue");

  // LABEL
  drawLabel("bola1", x1, 50);
  drawLabel("bola2", x2, 50);

  // PANAH
  drawArrow(x1, 80, v1, "red");
  drawArrow(x2, 80, v2, "blue");

  drawEfek();

  x1 += v1 * speed;
  x2 += v2 * speed;

  if (!tumbuk && Math.abs(x1 - x2) <= size) {
    tumbukan();
    tumbuk = true;
  }

  drawWatermark();

  animasiId = requestAnimationFrame(animate);
}

// =====================
document.getElementById("e").addEventListener("input", () => {
  e = +document.getElementById("e").value;
  updateJenisTumbukan();
});
