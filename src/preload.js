'use strict';

const { contextBridge, ipcRenderer } = require('electron');

function subscribe(channel, callback) {
  const handler = (_event, payload) => callback(payload);
  ipcRenderer.on(channel, handler);
  return () => ipcRenderer.removeListener(channel, handler);
}

contextBridge.exposeInMainWorld('glass', {
  onEditGlass: (callback) => subscribe('widget:editGlass', callback),
  setTransparency: (value) => ipcRenderer.send('glass:transparency', value),
  onState: (callback) => subscribe('widget:state', callback),
  onVolume: (callback) => subscribe('widget:volume', callback),
  onSeek: (callback) => subscribe('widget:seek', callback),
  onVisibility: (callback) => subscribe('widget:visibility', callback),
  onArt: (callback) => subscribe('widget:art', callback),
  onAppIcon: (callback) => subscribe('widget:app-icon', callback),
  onLayout: (callback) => subscribe('widget:layout', callback),
  onDragging: (callback) => subscribe('widget:dragging', callback),
  startWindowDrag: (x, y) => ipcRenderer.send('glass:windowDrag:start', x, y),
  moveWindowDrag: (x, y) => ipcRenderer.send('glass:windowDrag:move', x, y),
  endWindowDrag: () => ipcRenderer.send('glass:windowDrag:end'),
  hover: (value) => ipcRenderer.send('glass:hover', Boolean(value)),
  focus: () => ipcRenderer.send('glass:focus'),
  interaction: (value) => ipcRenderer.send('glass:interaction', Boolean(value)),
  setVolume: (value) => ipcRenderer.send('glass:volume', value),
  setMuted: (value) => ipcRenderer.send('glass:muted', Boolean(value)),
  seek: (value) => ipcRenderer.send('glass:seek', value),
  toggle: () => ipcRenderer.send('glass:toggle'),
  next: () => ipcRenderer.send('glass:next'),
  previous: () => ipcRenderer.send('glass:previous'),
  requestState: () => ipcRenderer.send('glass:requestState'),
});

// Both renderer pages use the same design-space coordinates as the main process.
// Scale the whole page independently of Chromium's per-origin zoom preferences.
window.addEventListener('DOMContentLoaded', () => {
  const scale = Number(new URLSearchParams(location.search).get('scale'));
  if (!(scale >= 0.4 && scale <= 1.5)) return;
  Object.assign(document.body.style, {
    width: (100 / scale) + '%',
    height: (100 / scale) + '%',
    transformOrigin: '0 0',
    transform: 'scale(' + scale + ')',
  });
}, { once: true });
