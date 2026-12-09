import { isIframed } from '../../utils/index.js';

/**
 * Provides a post message API for scenes contained
 * in an iframe.
 */
export function initPostMessageAPI (scene) {
  // Handles fullscreen behavior when inside an iframe.
  if (!isIframed()) { return; }
  // postMessage API handler
  // Kept on the scene to remove the listener in disconnectedCallback.
  scene.onPostMessage = postMessageAPIHandler.bind(scene);
  window.addEventListener('message', scene.onPostMessage);
}

function postMessageAPIHandler (event) {
  var scene = this;
  if (!event.data) { return; }

  switch (event.data.type) {
    case 'vr': {
      switch (event.data.data) {
        case 'enter':
          scene.enterVR();
          break;
        case 'exit':
          scene.exitVR();
          break;
      }
    }
  }
}
