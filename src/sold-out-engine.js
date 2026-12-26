/**
 * ==============================================================================
 * ELITE SYSTEMS - „HEUTE NICHT DA“: ROT DURCHGESTRICHENE GERICHTE
 * ==============================================================================
 * Im Handy-Admin unter „Heute nicht da“ abgehakte Gerichte (settings.soldOut)
 * werden auf den Karten-Videos abgedunkelt und rot durchgestrichen. Wo welches
 * Gericht steht, steht in sold-out-data.js.
 *
 * Die Ebene liegt als 1920×1080-Fläche genau über dem Video (gleiche
 * Skalierung wie object-fit: cover), alle Stellen sind Prozentangaben darin.
 * Fehler hier dürfen nie die Speisekarte stören, deshalb alles in try/catch.
 * ==============================================================================
 */

import { getState } from './state-manager.js';
import { SOLD_OUT_GROUPS, MENU_VIDEOS } from './sold-out-data.js';

const CHECK_INTERVAL_MS = 1000;
const W = 1920;
const H = 1080;

let layer = null;
let canvas = null;
let activeScreenNumber = null;
let loopId = null;
let shownKey = '';

export function initSoldOutEngine(containerEl, screenNum) {
  activeScreenNumber = screenNum ? parseInt(screenNum, 10) : null;
  layer = containerEl.querySelector('.elite-soldout-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.className = 'elite-soldout-layer';
    containerEl.appendChild(layer);
  }
  if (loopId) clearInterval(loopId);
  loopId = setInterval(() => {
    try { check(); } catch (err) { console.warn('❌ [Nicht da] Fehler', err); }
  }, CHECK_INTERVAL_MS);
}

export function setSoldOutActiveScreen(screenNum) {
  activeScreenNumber = screenNum ? parseInt(screenNum, 10) : null;
  clear();
}

function check() {
  if (!layer) return;
  const state = getState();
  const soldOut = Array.isArray(state.settings?.soldOut) ? state.settings.soldOut : [];
  const video = document.getElementById('fullscreen-menu-video');
  const screen = state.screens?.[activeScreenNumber] || {};
  const expected = MENU_VIDEOS[activeScreenNumber];
  const placeholder = document.getElementById('fullscreen-default-menu');
  // Nur über dem Video, an dem ausgemessen wurde (oder seinem Standbild)
  const videoOk = Boolean(
    expected && video && video.style.display !== 'none' && placeholder?.style.display !== 'block' &&
    String(screen.mediaUrl || '').includes(expected)
  );

  const key = videoOk && soldOut.length ? `${activeScreenNumber}|${soldOut.join(',')}` : '';
  if (key !== shownKey) render(key ? soldOut : []);
}

function render(soldOut) {
  clear();
  if (!soldOut.length) return;
  const wanted = new Set(soldOut);
  canvas = document.createElement('div');
  canvas.className = 'elite-soldout-canvas';
  for (const group of SOLD_OUT_GROUPS) {
    for (const item of group.items) {
      if (!wanted.has(item.id)) continue;
      for (const mark of item.marks) {
        if (mark.tv === activeScreenNumber) canvas.appendChild(createMark(mark));
      }
    }
  }
  if (!canvas.childElementCount) {
    canvas = null;
    return;
  }
  layer.appendChild(canvas);
  shownKey = `${activeScreenNumber}|${soldOut.join(',')}`;
}

function createMark({ box, lines = [], thick = 5 }) {
  const el = document.createElement('div');
  el.className = 'elite-soldout-mark';
  if (box) {
    const dim = document.createElement('div');
    dim.className = 'elite-soldout-dim';
    place(dim, box[0], box[1], box[2] - box[0], box[3] - box[1]);
    el.appendChild(dim);
  }
  for (const [x1, x2, y] of lines) {
    const line = document.createElement('div');
    line.className = 'elite-soldout-line';
    place(line, x1, y - thick / 2, x2 - x1, thick);
    el.appendChild(line);
  }
  return el;
}

function place(el, x, y, w, h) {
  el.style.left = `${(x / W * 100).toFixed(3)}%`;
  el.style.top = `${(y / H * 100).toFixed(3)}%`;
  el.style.width = `${(w / W * 100).toFixed(3)}%`;
  el.style.height = `${(h / H * 100).toFixed(3)}%`;
}

function clear() {
  shownKey = '';
  canvas = null;
  if (layer) layer.replaceChildren();
}

export function stopSoldOutEngine() {
  if (loopId) {
    clearInterval(loopId);
    loopId = null;
  }
  clear();
}
