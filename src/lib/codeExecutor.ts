import { executeUserCode } from './sandbox';

/**
 * Executes user code in a sandboxed environment and returns the iframe
 * for live preview purposes
 */
export function createPreviewIframe(html: string, css: string, userCode: string): HTMLIFrameElement {
  return executeUserCode(html, css, userCode);
}

