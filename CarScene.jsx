
/* =========================================
   FORMULA — ANATOMY OF SPEED EXPERIENCE
   ========================================= */

.machine-visual {
  isolation: isolate;
}

.car-experience {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.car-experience .car-canvas {
  position: absolute;
  inset: 34px 0 32px;
}

.car-experience .car-canvas canvas {
  display: block;
  width: 100% !important;
  height: 100% !important;
  touch-action: pan-y;
}

.car-controls {
  position: absolute;
  z-index: 7;
  top: 48px;
  right: 18px;
  display: flex;
  gap: 4px;
  padding: 4px;
  background: rgba(32, 37, 34, 0.92);
  border: 1px solid rgba(255,255,255,.12);
  backdrop-filter: blur(12px);
}

.car-controls button {
  border: 0;
  padding: 9px 11px;
  background: transparent;
  color: #c5c4bc;
  font: 8px var(--mono);
  letter-spacing: .08em;
  cursor: pointer;
  transition: background .25s ease, color .25s ease;
}

.car-controls button:hover,
.car-controls button.selected {
  background: var(--red);
  color: #fff;
}

.car-mode-note {
  position: absolute;
  z-index: 6;
  right: 18px;
  bottom: 49px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #696c65;
  font: 8px var(--mono);
  letter-spacing: .08em;
  pointer-events: none;
}

.car-component-key {
  position: absolute;
  z-index: 6;
  left: 18px;
  bottom: 49px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: #777970;
  font: 7px var(--mono);
  letter-spacing: .08em;
  pointer-events: none;
}

@media (max-width: 620px) {
  .car-controls {
    top: 43px;
    right: 10px;
    gap: 2px;
    padding: 3px;
  }

  .car-controls button {
    padding: 8px 7px;
    font-size: 7px;
  }

  .car-mode-note {
    right: 10px;
    bottom: 43px;
    max-width: 58%;
    font-size: 6px;
    line-height: 1.5;
    text-align: right;
  }

  .car-component-key {
    left: 10px;
    bottom: 43px;
    font-size: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .car-controls button {
    transition: none;
  }
  }
    
