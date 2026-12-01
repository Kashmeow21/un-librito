const notas = [
  "Me agrada las conversaciones contigo, incluso cuando hablamos cosas random ",
  "Los dias pasan super rapido, pero los momentos se recuerdan wiwiw.",
  "Quería dejar esto aquí para que cuando tengas un día pesado recuerdes que alguien siempre se alegra de saber de ti."
];

const cajaNotas = document.getElementById("caja-notas");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnReiniciar = document.getElementById("btn-reiniciar");
const contador = document.getElementById("contador");
const fechaActual = document.getElementById("fecha-actual");
const selloFinal = document.getElementById("sello-final");

const hoy = new Date();
fechaActual.textContent = hoy.toLocaleDateString("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric"
});

let indice = 0;
const totalPasos = notas.length + 1;

btnSiguiente.addEventListener("click", () => {
  if (indice < notas.length) {
    const parrafo = document.createElement("p");
    parrafo.className = "linea";
    parrafo.textContent = notas[indice];
    cajaNotas.appendChild(parrafo);

    requestAnimationFrame(() => {
      parrafo.classList.add("visible");
    });

    indice++;
    contador.textContent = `${indice + 1} / ${totalPasos}`;

    // Soltar una pequeña brisa extra de pétalos al pasar página
    soltarRafagaSuave();

    if (indice === notas.length) {
      btnSiguiente.textContent = "Fin de la nota";
      btnSiguiente.disabled = true;
      selloFinal.classList.add("mostrar");
      btnReiniciar.classList.remove("oculto");
    }
  }
});

btnReiniciar.addEventListener("click", () => {
  const todas = cajaNotas.querySelectorAll(".linea");
  todas.forEach((p, idx) => {
    if (idx > 0) p.remove();
  });

  indice = 0;
  contador.textContent = `1 / ${totalPasos}`;
  btnSiguiente.textContent = "Seguir leyendo";
  btnSiguiente.disabled = false;
  selloFinal.classList.remove("mostrar");
  btnReiniciar.classList.add("oculto");
});

// --- RAMAS FRONDOSAS EN AMBOS LADOS, LUCES SUAVES Y PÉTALOS SAKURA ---
const canvasSakura = document.getElementById("sakura-canvas");
const ctxSakura = canvasSakura.getContext("2d");

let anchoSakura = (canvasSakura.width = window.innerWidth);
let altoSakura = (canvasSakura.height = window.innerHeight);

const tonosSakura = [
  "rgba(250, 214, 224, 0.90)",
  "rgba(243, 184, 200, 0.85)",
  "rgba(255, 242, 246, 0.94)",
  "rgba(232, 158, 178, 0.80)"
];

const punteroSakura = { x: -1000, y: -1000, vx: 0, vy: 0, activo: false };
let vientoSakura = 0.35;
let tiempoSakura = 0;

window.addEventListener("resize", () => {
  anchoSakura = canvasSakura.width = window.innerWidth;
  altoSakura = canvasSakura.height = window.innerHeight;
});

window.addEventListener("mousemove", (e) => {
  if (punteroSakura.activo) {
    punteroSakura.vx = (e.clientX - punteroSakura.x) * 0.14;
    punteroSakura.vy = (e.clientY - punteroSakura.y) * 0.14;
  }
  punteroSakura.x = e.clientX;
  punteroSakura.y = e.clientY;
  punteroSakura.activo = true;
});

function obtenerEscalaRama() {
  return Math.min(1.08, Math.max(0.56, anchoSakura / 1200));
}

function puntosRacimos() {
  const s = obtenerEscalaRama();
  return [
    { x: 60 * s, y: 34 * s },
    { x: 118 * s, y: 58 * s },
    { x: 178 * s, y: 84 * s },
    { x: 236 * s, y: 58 * s },
    { x: 102 * s, y: 112 * s },
    { x: 146 * s, y: 152 * s },
    { x: 295 * s, y: 108 * s },
    { x: 340 * s, y: 84 * s },
    { x: anchoSakura - 64 * s, y: 38 * s },
    { x: anchoSakura - 124 * s, y: 66 * s },
    { x: anchoSakura - 184 * s, y: 92 * s },
    { x: anchoSakura - 238 * s, y: 62 * s },
    { x: anchoSakura - 108 * s, y: 118 * s },
    { x: anchoSakura - 154 * s, y: 154 * s },
    { x: anchoSakura - 290 * s, y: 114 * s },
    { x: anchoSakura - 335 * s, y: 88 * s }
  ];
}

// Luces bokeh muy suaves flotando en el fondo
const lucesFondo = Array.from({ length: 14 }, () => ({
  x: Math.random() * anchoSakura,
  y: Math.random() * altoSakura,
  r: 22 + Math.random() * 45,
  fase: Math.random() * Math.PI * 2,
  vel: 0.008 + Math.random() * 0.01
}));

function dibujarLucesFondo() {
  lucesFondo.forEach((luz) => {
    luz.fase += luz.vel;
    const alfa = 0.14 + Math.sin(luz.fase) * 0.07;
    const grad = ctxSakura.createRadialGradient(luz.x, luz.y, 0, luz.x, luz.y, luz.r);
    grad.addColorStop(0, `rgba(255, 245, 248, ${alfa})`);
    grad.addColorStop(1, "rgba(255, 245, 248, 0)");
    ctxSakura.fillStyle = grad;
    ctxSakura.beginPath();
    ctxSakura.arc(luz.x, luz.y, luz.r, 0, Math.PI * 2);
    ctxSakura.fill();
  });
}

function trazarRamaOrganica(x0, y0, cx, cy, x1, y1, grosorInicio, grosorFin) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const r0 = grosorInicio * 0.5;
  const r1 = grosorFin * 0.5;
  const rm = ((grosorInicio + grosorFin) * 0.5) * 0.5;

  ctxSakura.save();
  ctxSakura.fillStyle = "rgba(82, 58, 53, 0.74)";
  ctxSakura.beginPath();
  ctxSakura.moveTo(x0 + nx * r0, y0 + ny * r0);
  ctxSakura.quadraticCurveTo(cx + nx * rm, cy + ny * rm, x1 + nx * r1, y1 + ny * r1);
  ctxSakura.arc(x1, y1, Math.max(0.6, r1), Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
  ctxSakura.quadraticCurveTo(cx - nx * rm, cy - ny * rm, x0 - nx * r0, y0 - ny * r0);
  ctxSakura.closePath();
  ctxSakura.fill();
  ctxSakura.restore();
}

function dibujarFlorSakura(x, y, radio, rotacion, apertura = 1) {
  ctxSakura.save();
  ctxSakura.translate(x, y);
  ctxSakura.rotate(rotacion);

  ctxSakura.beginPath();
  ctxSakura.arc(0, radio * 0.14, radio * 0.96 * apertura, 0, Math.PI * 2);
  ctxSakura.fillStyle = "rgba(185, 115, 132, 0.14)";
  ctxSakura.fill();

  for (let i = 0; i < 5; i++) {
    ctxSakura.save();
    ctxSakura.rotate(((Math.PI * 2) / 5) * i);
    ctxSakura.scale(1, apertura);

    ctxSakura.beginPath();
    ctxSakura.moveTo(0, 0);
    ctxSakura.bezierCurveTo(-radio * 0.72, -radio * 0.38, -radio * 0.82, -radio * 1.25, -radio * 0.14, -radio * 1.42);
    ctxSakura.lineTo(0, -radio * 1.16);
    ctxSakura.lineTo(radio * 0.14, -radio * 1.42);
    ctxSakura.bezierCurveTo(radio * 0.82, -radio * 1.25, radio * 0.72, -radio * 0.38, 0, 0);

    const grad = ctxSakura.createLinearGradient(0, 0, 0, -radio * 1.4);
    grad.addColorStop(0, "rgba(236, 162, 184, 0.90)");
    grad.addColorStop(0.55, "rgba(252, 218, 228, 0.94)");
    grad.addColorStop(1, "rgba(255, 248, 250, 0.96)");
    ctxSakura.fillStyle = grad;
    ctxSakura.fill();
    ctxSakura.restore();
  }

  ctxSakura.beginPath();
  ctxSakura.arc(0, 0, radio * 0.19, 0, Math.PI * 2);
  ctxSakura.fillStyle = "rgba(168, 92, 112, 0.88)";
  ctxSakura.fill();

  ctxSakura.strokeStyle = "rgba(155, 84, 104, 0.68)";
  ctxSakura.lineWidth = 0.85;
  for (let k = 0; k < 6; k++) {
    const a = ((Math.PI * 2) / 6) * k + 0.25;
    ctxSakura.beginPath();
    ctxSakura.moveTo(0, 0);
    ctxSakura.lineTo(Math.cos(a) * radio * 0.44, Math.sin(a) * radio * 0.44);
    ctxSakura.stroke();
  }

  ctxSakura.restore();
}

function dibujarCapulloDetalle(x, y, angulo, tamano) {
  ctxSakura.save();
  ctxSakura.translate(x, y);
  ctxSakura.rotate(angulo);

  ctxSakura.beginPath();
  ctxSakura.moveTo(-tamano * 0.32, 0);
  ctxSakura.lineTo(0, -tamano * 0.38);
  ctxSakura.lineTo(tamano * 0.32, 0);
  ctxSakura.closePath();
  ctxSakura.fillStyle = "rgba(128, 138, 108, 0.75)";
  ctxSakura.fill();

  ctxSakura.beginPath();
  ctxSakura.moveTo(-tamano * 0.25, -tamano * 0.2);
  ctxSakura.quadraticCurveTo(-tamano * 0.68, -tamano * 0.95, 0, -tamano * 1.5);
  ctxSakura.quadraticCurveTo(tamano * 0.68, -tamano * 0.95, tamano * 0.25, -tamano * 0.2);
  ctxSakura.closePath();
  ctxSakura.fillStyle = "rgba(244, 182, 199, 0.92)";
  ctxSakura.fill();

  ctxSakura.restore();
}

function dibujarRamasBonitas() {
  const s = obtenerEscalaRama();

  // --- Rama izquierda ---
  trazarRamaOrganica(-15, -10 * s, 95 * s, 32 * s, 215 * s, 74 * s, 11.5 * s, 4.8 * s);
  trazarRamaOrganica(205 * s, 70 * s, 265 * s, 88 * s, 345 * s, 106 * s, 4.8 * s, 1.6 * s);
  trazarRamaOrganica(74 * s, 24 * s, 105 * s, 72 * s, 152 * s, 156 * s, 6.8 * s, 2 * s);
  trazarRamaOrganica(112 * s, 82 * s, 88 * s, 98 * s, 70 * s, 122 * s, 3.8 * s, 1.5 * s);
  trazarRamaOrganica(162 * s, 54 * s, 202 * s, 40 * s, 248 * s, 54 * s, 4.6 * s, 1.6 * s);
  trazarRamaOrganica(276 * s, 88 * s, 310 * s, 74 * s, 344 * s, 82 * s, 3.2 * s, 1.3 * s);

  // --- Rama derecha ---
  trazarRamaOrganica(anchoSakura + 15, -8 * s, anchoSakura - 102 * s, 38 * s, anchoSakura - 218 * s, 82 * s, 11 * s, 4.5 * s);
  trazarRamaOrganica(anchoSakura - 208 * s, 78 * s, anchoSakura - 262 * s, 96 * s, anchoSakura - 340 * s, 114 * s, 4.5 * s, 1.6 * s);
  trazarRamaOrganica(anchoSakura - 82 * s, 30 * s, anchoSakura - 116 * s, 82 * s, anchoSakura - 158 * s, 158 * s, 6.5 * s, 2 * s);
  trazarRamaOrganica(anchoSakura - 122 * s, 88 * s, anchoSakura - 94 * s, 106 * s, anchoSakura - 76 * s, 130 * s, 3.6 * s, 1.5 * s);
  trazarRamaOrganica(anchoSakura - 165 * s, 60 * s, anchoSakura - 208 * s, 44 * s, anchoSakura - 252 * s, 58 * s, 4.4 * s, 1.6 * s);
  trazarRamaOrganica(anchoSakura - 275 * s, 94 * s, anchoSakura - 308 * s, 80 * s, anchoSakura - 340 * s, 88 * s, 3.1 * s, 1.3 * s);

  const racimosIzq = [
    { x: 54 * s, y: 28 * s, r: 12 * s, rot: 0.2, ap: 0.95 },
    { x: 84 * s, y: 44 * s, r: 15.5 * s, rot: 0.7, ap: 1 },
    { x: 118 * s, y: 58 * s, r: 13.5 * s, rot: -0.3, ap: 0.92 },
    { x: 148 * s, y: 72 * s, r: 10.5 * s, rot: 1.1, ap: 0.8 },
    { x: 178 * s, y: 84 * s, r: 15 * s, rot: 0.4, ap: 1 },
    { x: 206 * s, y: 70 * s, r: 11.5 * s, rot: -0.6, ap: 0.86 },
    { x: 236 * s, y: 56 * s, r: 13 * s, rot: 0.9, ap: 0.98 },
    { x: 102 * s, y: 110 * s, r: 12.5 * s, rot: 0.5, ap: 0.92 },
    { x: 134 * s, y: 132 * s, r: 11 * s, rot: -0.2, ap: 0.84 },
    { x: 278 * s, y: 98 * s, r: 11.5 * s, rot: 0.3, ap: 0.88 },
    { x: 314 * s, y: 84 * s, r: 9.5 * s, rot: -0.5, ap: 0.82 }
  ];

  const racimosDer = [
    { x: anchoSakura - 58 * s, y: 32 * s, r: 12 * s, rot: -0.3, ap: 0.95 },
    { x: anchoSakura - 92 * s, y: 50 * s, r: 15 * s, rot: 0.5, ap: 1 },
    { x: anchoSakura - 124 * s, y: 66 * s, r: 13 * s, rot: -0.7, ap: 0.92 },
    { x: anchoSakura - 154 * s, y: 80 * s, r: 10.5 * s, rot: 0.8, ap: 0.8 },
    { x: anchoSakura - 184 * s, y: 92 * s, r: 14.5 * s, rot: -0.4, ap: 1 },
    { x: anchoSakura - 212 * s, y: 76 * s, r: 11.5 * s, rot: 0.6, ap: 0.86 },
    { x: anchoSakura - 240 * s, y: 60 * s, r: 12.5 * s, rot: -0.9, ap: 0.96 },
    { x: anchoSakura - 108 * s, y: 116 * s, r: 12 * s, rot: -0.5, ap: 0.9 },
    { x: anchoSakura - 140 * s, y: 136 * s, r: 10.5 * s, rot: 0.2, ap: 0.84 },
    { x: anchoSakura - 274 * s, y: 106 * s, r: 11 * s, rot: -0.3, ap: 0.88 },
    { x: anchoSakura - 310 * s, y: 90 * s, r: 9.5 * s, rot: 0.5, ap: 0.82 }
  ];

  [...racimosIzq, ...racimosDer].forEach((f) => {
    dibujarFlorSakura(f.x, f.y, f.r, f.rot, f.ap);
  });

  dibujarCapulloDetalle(152 * s, 156 * s, 0.35, 9.5 * s);
  dibujarCapulloDetalle(70 * s, 122 * s, 0.6, 8.5 * s);
  dibujarCapulloDetalle(248 * s, 54 * s, 1.15, 9 * s);
  dibujarCapulloDetalle(345 * s, 106 * s, 1.3, 9.5 * s);
  dibujarCapulloDetalle(344 * s, 82 * s, 1.1, 8 * s);

  dibujarCapulloDetalle(anchoSakura - 158 * s, 158 * s, -0.35, 9.5 * s);
  dibujarCapulloDetalle(anchoSakura - 76 * s, 130 * s, -0.6, 8.5 * s);
  dibujarCapulloDetalle(anchoSakura - 252 * s, 58 * s, -1.15, 9 * s);
  dibujarCapulloDetalle(anchoSakura - 340 * s, 114 * s, -1.3, 9.5 * s);
  dibujarCapulloDetalle(anchoSakura - 340 * s, 88 * s, -1.1, 8 * s);
}

class Petalo {
  constructor() {
    this.reiniciar(true);
  }

  reiniciar(inicioAleatorio = false) {
    this.profundidad = 0.45 + Math.random() * 0.85;
    this.tamano = (6.5 + Math.random() * 6.5) * this.profundidad;

    if (Math.random() < 0.74) {
      const puntos = puntosRacimos();
      const origen = puntos[Math.floor(Math.random() * puntos.length)];
      this.x = origen.x + (Math.random() - 0.5) * 32;
      this.y = inicioAleatorio
        ? origen.y + Math.random() * altoSakura * 0.75
        : origen.y + (Math.random() - 0.5) * 16;
    } else {
      this.x = Math.random() * (anchoSakura + 180) - 90;
      this.y = inicioAleatorio ? Math.random() * altoSakura : -25 - Math.random() * 60;
    }

    this.vy = (0.55 + Math.random() * 0.8) * this.profundidad;
    this.vx = (Math.random() * 0.5 - 0.25) * this.profundidad;

    this.angulo = Math.random() * Math.PI * 2;
    this.velGiro = (Math.random() - 0.5) * 0.025;
    this.faseOscilacion = Math.random() * Math.PI * 2;
    this.velOscilacion = 0.014 + Math.random() * 0.018;
    this.volteo = Math.random() * Math.PI;
    this.velVolteo = 0.02 + Math.random() * 0.025;

    this.color = tonosSakura[Math.floor(Math.random() * tonosSakura.length)];
    this.asimetria = 0.78 + Math.random() * 0.35;
  }

  actualizar() {
    this.faseOscilacion += this.velOscilacion;
    this.angulo += this.velGiro;
    this.volteo += this.velVolteo;

    const vaiven = Math.sin(this.faseOscilacion) * 0.55 * this.profundidad;
    this.x += this.vx + vaiven + vientoSakura * this.profundidad;
    this.y += this.vy;

    const dx = this.x - punteroSakura.x;
    const dy = this.y - punteroSakura.y;
    const distancia = Math.hypot(dx, dy);
    const radioInfluencia = 120;

    if (distancia < radioInfluencia && distancia > 0) {
      const fuerza = 1 - distancia / radioInfluencia;
      this.vx += (dx / distancia) * fuerza * 0.3 + punteroSakura.vx * fuerza * 0.07;
      this.vy += (dy / distancia) * fuerza * 0.2 + punteroSakura.vy * fuerza * 0.07;
    }

    this.vx *= 0.96;
    if (this.vy > 1.7 * this.profundidad) {
      this.vy *= 0.97;
    }

    if (this.y > altoSakura + 25 || this.x > anchoSakura + 100 || this.x < -100) {
      this.reiniciar(false);
    }
  }

  dibujar() {
    ctxSakura.save();
    ctxSakura.translate(this.x, this.y);
    ctxSakura.rotate(this.angulo);

    const escalaY = Math.cos(this.volteo);
    ctxSakura.scale(1, Math.abs(escalaY) < 0.15 ? 0.15 : escalaY);

    ctxSakura.beginPath();
    const s = this.tamano;

    ctxSakura.moveTo(0, 0);
    ctxSakura.bezierCurveTo(-s * 0.8, -s * 0.4, -s * this.asimetria, -s * 1.4, -s * 0.15, -s * 1.6);
    ctxSakura.lineTo(0, -s * 1.35);
    ctxSakura.lineTo(s * 0.15, -s * 1.6);
    ctxSakura.bezierCurveTo(s, -s * 1.4, s * 0.8, -s * 0.4, 0, 0);

    ctxSakura.fillStyle = this.color;
    ctxSakura.fill();
    ctxSakura.restore();
  }
}

const petalosSakura = [];
const totalPetalos = Math.min(105, Math.floor((anchoSakura * altoSakura) / 15000));
for (let i = 0; i < totalPetalos; i++) {
  petalosSakura.push(new Petalo());
}

function soltarRafagaSuave() {
  const puntos = puntosRacimos();
  for (let i = 0; i < 10; i++) {
    const p = new Petalo();
    const origen = puntos[Math.floor(Math.random() * puntos.length)];
    p.x = origen.x + (Math.random() - 0.5) * 24;
    p.y = origen.y + (Math.random() - 0.5) * 14;
    p.vx = (Math.random() - 0.5) * 2.2;
    p.vy = 0.8 + Math.random() * 1.2;
    petalosSakura.push(p);
  }
  if (petalosSakura.length > 150) {
    petalosSakura.splice(0, petalosSakura.length - 150);
  }
}

function animarSakura() {
  tiempoSakura += 0.005;
  vientoSakura = Math.sin(tiempoSakura) * 0.45;

  ctxSakura.clearRect(0, 0, anchoSakura, altoSakura);
  dibujarLucesFondo();
  dibujarRamasBonitas();

  punteroSakura.vx *= 0.9;
  punteroSakura.vy *= 0.9;

  for (let i = 0; i < petalosSakura.length; i++) {
    petalosSakura[i].actualizar();
    petalosSakura[i].dibujar();
  }

  requestAnimationFrame(animarSakura);
}

animarSakura();