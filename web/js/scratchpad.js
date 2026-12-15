/**
 * 互動手寫計算草稿板（支援滑鼠、觸控與 Apple Pencil）
 */
window.Scratchpad = (() => {
  let canvas = null;
  let ctx = null;
  let isDrawing = false;
  let color = "#1e293b";
  let lineWidth = 2.6;
  let isEraser = false;
  let strokes = [];
  let currentStroke = null;
  let initialized = false;

  function drawGrid() {
    if (!canvas || !ctx) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    // Subtle math grid
    ctx.save();
    ctx.strokeStyle = document.body.classList.contains("dark")
      ? "rgba(148, 163, 184, 0.14)"
      : "rgba(148, 163, 184, 0.22)";
    ctx.lineWidth = 1;
    const step = 24;
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function redrawAll() {
    if (!canvas || !ctx) return;
    drawGrid();
    for (const s of strokes) {
      if (!s.points.length) continue;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = s.width;
      if (s.eraser) {
        ctx.strokeStyle = document.body.classList.contains("dark") ? "#0f172a" : "#ffffff";
      } else {
        ctx.strokeStyle = s.color;
      }
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawAll();
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function attach(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    resizeCanvas();

    if (initialized) return;
    initialized = true;

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      isDrawing = true;
      const pt = getPoint(e);
      currentStroke = {
        color,
        width: isEraser ? 18 : lineWidth,
        eraser: isEraser,
        points: [pt]
      };
      strokes.push(currentStroke);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || !currentStroke) return;
      e.preventDefault();
      const pt = getPoint(e);
      const prev = currentStroke.points[currentStroke.points.length - 1];
      currentStroke.points.push(pt);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = currentStroke.width;
      ctx.strokeStyle = currentStroke.eraser
        ? document.body.classList.contains("dark") ? "#0f172a" : "#ffffff"
        : currentStroke.color;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      ctx.restore();
    });

    const endDraw = () => {
      isDrawing = false;
      currentStroke = null;
    };
    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);
    window.addEventListener("resize", () => {
      if (canvas && canvas.offsetParent !== null) resizeCanvas();
    });
  }

  function setColor(c) {
    color = c;
    isEraser = false;
  }

  function setEraser(flag) {
    isEraser = Boolean(flag);
  }

  function undo() {
    strokes.pop();
    redrawAll();
  }

  function clear() {
    strokes = [];
    redrawAll();
  }

  function openModal() {
    const modal = document.getElementById("scratchpad-modal");
    if (!modal) return;
    modal.classList.add("open");
    const c = document.getElementById("scratchpad-canvas");
    attach(c);
    setTimeout(resizeCanvas, 30);
  }

  function closeModal() {
    const modal = document.getElementById("scratchpad-modal");
    if (modal) modal.classList.remove("open");
  }

  return {
    openModal,
    closeModal,
    setColor,
    setEraser,
    undo,
    clear,
    redrawAll
  };
})();
