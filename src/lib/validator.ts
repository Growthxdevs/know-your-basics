import type { Challenge } from "../types/challenge";

/**
 * Validates user's solution against challenge requirements
 */
export async function validateSolution(
  challenge: Challenge,
  userCode: string
): Promise<boolean> {
  return new Promise((resolve) => {
    // Sanitize code length
    if (userCode.length > 10000) {
      resolve(false);
      return;
    }

    // For validation, we need access to contentDocument, so we'll create the iframe directly
    // without sandbox restrictions (validation is safe as it's controlled)
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";

    const content = `
      <!DOCTYPE html>
      <html style="height: 100%; margin: 0; padding: 0; overflow: hidden;">
        <head>
          <meta charset="UTF-8">
          <style>
            ${challenge.initialCSS}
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
          ${challenge.initialHTML}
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

    iframe.srcdoc = content;

    // Make iframe visible but off-screen for validation
    // This is necessary because browsers don't calculate layout for display:none elements
    iframe.style.display = "block";
    iframe.style.position = "absolute";
    iframe.style.left = "-9999px";
    iframe.style.top = "0";
    iframe.style.width = "500px";
    iframe.style.height = "500px";
    iframe.style.visibility = "hidden";

    let resolved = false;

    // Set up load handler before appending
    const handleLoad = () => {
      try {
        // Try to access document via contentWindow (works better with sandbox)
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (!doc) {
          console.error(
            "Validation: document not accessible via contentDocument or contentWindow"
          );
          if (!resolved) {
            resolved = true;
            resolve(false);
          }
          return;
        }

        // Wait for JavaScript to execute, DOM to update, and layout to calculate
        // This is especially important for code that manipulates styles
        // We need to wait for the browser to calculate layout after code execution
        setTimeout(() => {
          if (resolved) return;

          // Check again if document is accessible
          const doc = iframe.contentDocument || iframe.contentWindow?.document;
          if (!doc) {
            console.error("Validation: document not accessible after timeout");
            if (!resolved) {
              resolved = true;
              resolve(false);
            }
            return;
          }

          // Force a reflow to ensure layout is calculated
          try {
            doc.body.offsetHeight;
          } catch (e) {
            console.error("Validation: Error accessing body:", e);
          }

          // Wait a bit more for any pending style calculations
          setTimeout(() => {
            if (resolved) return;

            // Final check before validation
            const doc =
              iframe.contentDocument || iframe.contentWindow?.document;
            const win = iframe.contentWindow;
            if (!doc || !win) {
              console.error(
                "Validation: document or contentWindow not accessible"
              );
              if (!resolved) {
                resolved = true;
                resolve(false);
              }
              return;
            }

            resolved = true;

            try {
              const isValid = challenge.validationFn(iframe);
              console.log(
                "Validation result:",
                isValid,
                "for challenge:",
                challenge.id
              );
              resolve(isValid);
            } catch (validationError) {
              console.error("Validation function error:", validationError);
              resolve(false);
            }

            // Clean up
            setTimeout(() => {
              if (iframe.parentNode) {
                iframe.remove();
              }
            }, 100);
          }, 150);
        }, 300); // Increased initial wait for code execution
      } catch (error) {
        console.error("Validation error:", error);
        if (!resolved) {
          resolved = true;
          resolve(false);
        }

        setTimeout(() => {
          if (iframe.parentNode) {
            iframe.remove();
          }
        }, 100);
      }
    };

    // Set up the load handler
    iframe.onload = handleLoad;

    // Append to DOM - srcdoc content needs iframe to be in DOM to load
    document.body.appendChild(iframe);

    // Check if iframe is already loaded (might happen in some browsers)
    if (
      iframe.contentDocument &&
      iframe.contentDocument.readyState === "complete"
    ) {
      // If already loaded, trigger the handler manually
      setTimeout(() => handleLoad(), 0);
    }

    iframe.onerror = () => {
      if (!resolved) {
        resolved = true;
        resolve(false);
      }
      if (iframe.parentNode) {
        iframe.remove();
      }
    };

    // Timeout after 5 seconds
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        resolve(false);
      }
      if (iframe.parentNode) {
        iframe.remove();
      }
    }, 5000);
  });
}
