# Ex07 Smiley Drawing using HTML5 Canvas
## Date:05-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```index.html```
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Canvas Studio — Drawing Application</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="app-container">
    <header class="toolbar">
      <div class="brand">
        <span class="brand-dot"></span>
        <h1>Canvas Studio</h1>
      </div>

      <div class="tool-group" aria-label="Drawing Tools">
        <button class="tool-btn active" data-tool="pencil" title="Freehand Pencil">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          <span>Pencil</span>
        </button>
        <button class="tool-btn" data-tool="line" title="Line">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="19" x2="19" y2="5"/></svg>
          <span>Line</span>
        </button>
        <button class="tool-btn" data-tool="rectangle" title="Rectangle">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="1"/></svg>
          <span>Rectangle</span>
        </button>
        <button class="tool-btn" data-tool="circle" title="Circle">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>
          <span>Circle</span>
        </button>
        <button class="tool-btn" data-tool="eraser" title="Eraser">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>
          <span>Erase</span>
        </button>
      </div>

      <div class="tool-group" aria-label="Stroke Properties">
        <label class="control-item" for="colorPicker">
          <span>Color</span>
          <input type="color" id="colorPicker" value="#1e293b" />
        </label>

        <label class="control-item" for="lineWidth">
          <span>Width: <strong id="widthValue">4</strong>px</span>
          <input type="range" id="lineWidth" min="1" max="40" value="4" />
        </label>
      </div>

      <div class="tool-group actions">
        <button id="clearBtn" class="action-btn danger" title="Clear Canvas">Clear Canvas</button>
        <button id="downloadBtn" class="action-btn primary" title="Save as PNG">Download PNG</button>
      </div>
    </header>

    <main class="canvas-wrapper">
      <canvas id="drawingCanvas"></canvas>
    </main>
  </div>

  <script src="script.js"></script>
</body>
</html>
```
```style.css```
```
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg-app: #f1f5f9;
  --bg-toolbar: #ffffff;
  --border: #e2e8f0;
  --text-main: #0f172a;
  --text-muted: #475569;
  --accent: #2563eb;
  --accent-soft: #eff6ff;
  --danger: #dc2626;
  --danger-soft: #fef2f2;
  --shadow: 0 4px 20px rgba(15, 23, 42, 0.08);
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg-app);
  color: var(--text-main);
  height: 100vh;
  overflow: hidden;
}

.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 12px;
  gap: 12px;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--bg-toolbar);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 16px;
  box-shadow: var(--shadow);
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
}

.brand-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
}

.brand h1 {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.tool-group {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #ffffff;
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tool-btn:hover {
  background: #f8fafc;
  color: var(--text-main);
}

.tool-btn.active {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent);
}

.control-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.85rem;
  color: var(--text-muted);
  background: #f8fafc;
}

#colorPicker {
  width: 28px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
}

#lineWidth {
  width: 100px;
  accent-color: var(--accent);
  cursor: pointer;
}

.action-btn {
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.15s ease;
}

.action-btn.danger {
  background: var(--danger-soft);
  color: var(--danger);
  border-color: #fecaca;
}

.action-btn.danger:hover {
  background: #fee2e2;
}

.action-btn.primary {
  background: var(--accent);
  color: #ffffff;
}

.action-btn.primary:hover {
  background: #1d4ed8;
}

.canvas-wrapper {
  flex: 1;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow);
  overflow: hidden;
  position: relative;
}

#drawingCanvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  touch-action: none;
}
```
```script.js```
```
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
```



## OUTPUT
<img width="1376" height="768" alt="image" src="https://github.com/user-attachments/assets/718e8caf-a7a6-4379-abf0-368e46ac3e1f" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
