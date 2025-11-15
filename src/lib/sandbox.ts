/**
 * Safe code execution using sandboxed iframe
 */

export function executeUserCode(
  html: string,
  css: string,
  userCode: string
): HTMLIFrameElement {
  // Create sandboxed iframe
  const iframe = document.createElement("iframe");
  iframe.setAttribute("sandbox", "allow-scripts");
  // Don't set display here - let the caller handle visibility

  const content = `
    <!DOCTYPE html>
    <html style="height: 100%; margin: 0; padding: 0; overflow: hidden;">
      <head>
        <meta charset="UTF-8">
        <style>
          ${css}
          html, body {
            margin: 0;
            padding: 20px;
            background: #121212;
            color: #ffffff;
            height: 100%;
            width: 100%;
            min-height: 400px;
            min-width: 300px;
            box-sizing: border-box;
            overflow: hidden;
          }
          * {
            box-sizing: border-box;
          }
        </style>
      </head>
      <body style="height: 100%; margin: 0; padding: 20px; overflow: hidden;">
        ${html}
        <script>
          // Override dangerous functions
          window.fetch = undefined;
          window.XMLHttpRequest = undefined;
          window.WebSocket = undefined;
          
          try {
            ${userCode}
          } catch(e) {
            console.error('Execution error:', e);
            window.error = e.message;
          }
        </script>
      </body>
    </html>
  `;

  // Set srcdoc - this will load when iframe is appended to DOM
  iframe.srcdoc = content;
  return iframe;
}
