const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const toolButtons = document.querySelectorAll(".tool-btn");
const colorPicker = document.getElementById("colorPicker");
const lineWidthInput = document.getElementById("lineWidth");
const widthValue = document.getElementById("widthValue");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");

let currentTool = "pencil";
let isDrawing = false;
let startX = 0;
let startY = 0;
let snapshot = null;

function resizeCanvas() {
  const wrapper = canvas.parentElement;
  const prevImage = canvas.width > 0 && canvas.height > 0
    ? ctx.getImageData(0, 0, canvas.width, canvas.height)
    : null;

  canvas.width = wrapper.clientWidth;
  canvas.height = wrapper.clientHeight;

  // Fill white background so exported PNGs are not transparent
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (prevImage) {
    ctx.putImageData(prevImage, 0, 0);
  }
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

toolButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    toolButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTool = btn.dataset.tool;
  });
});

lineWidthInput.addEventListener("input", () => {
  widthValue.textContent = lineWidthInput.value;
});

clearBtn.addEventListener("click", () => {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "canvas-drawing.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

function getPointerPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  };
}

function applyStrokeStyle() {
  ctx.lineWidth = Number(lineWidthInput.value);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = currentTool === "eraser" ? "#ffffff" : colorPicker.value;
}

function startDrawing(e) {
  isDrawing = true;
  const pos = getPointerPos(e);
  startX = pos.x;
  startY = pos.y;

  applyStrokeStyle();

  if (currentTool === "pencil" || currentTool === "eraser") {
    ctx.beginPath();
    ctx.moveTo(startX, startY);
  } else {
    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
  }
}

function draw(e) {
  if (!isDrawing) return;
  const pos = getPointerPos(e);

  if (currentTool === "pencil" || currentTool === "eraser") {
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    return;
  }

  // Restore canvas before drawing shape preview
  ctx.putImageData(snapshot, 0, 0);
  ctx.beginPath();

  if (currentTool === "line") {
    ctx.moveTo(startX, startY);
    ctx.lineTo(pos.x, pos.y);
  } else if (currentTool === "rectangle") {
    ctx.rect(startX, startY, pos.x - startX, pos.y - startY);
  } else if (currentTool === "circle") {
    const radius = Math.hypot(pos.x - startX, pos.y - startY);
    ctx.arc(startX, startY, radius, 0, Math.PI * 2);
  }

  ctx.stroke();
}

function stopDrawing() {
  if (!isDrawing) return;
  isDrawing = false;
  ctx.closePath();
}

canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
window.addEventListener("pointerup", stopDrawing);
