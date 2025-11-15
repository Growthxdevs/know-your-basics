import { useEffect, useRef } from "react";
import NeonBorder from "../ui/NeonBorder";

interface PreviewPanelProps {
  html: string;
  css: string;
  code: string;
}

export default function PreviewPanel({ html, css, code }: PreviewPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const codeKeyRef = useRef<string>("");

  useEffect(() => {
    console.log("PreviewPanel useEffect triggered", {
      codeLength: code.length,
      codePreview: code.substring(0, 50),
      containerExists: !!containerRef.current,
      htmlLength: html.length,
      cssLength: css.length,
    });

    if (!containerRef.current) {
      console.log("Preview: Container ref not available yet");
      return;
    }

    // Check if code actually changed
    const currentCodeKey = `${html}-${css}-${code}`;
    if (currentCodeKey === codeKeyRef.current && iframeRef.current) {
      console.log("Preview: Code unchanged, skipping update");
      return;
    }
    codeKeyRef.current = currentCodeKey;

    console.log("Preview: Updating iframe with new code", {
      codeLength: code.length,
      codePreview: code.substring(0, 100),
      htmlPreview: html.substring(0, 100),
    });

    // Remove old iframe completely
    if (iframeRef.current) {
      if (iframeRef.current.parentNode === containerRef.current) {
        containerRef.current.removeChild(iframeRef.current);
      }
      iframeRef.current = null;
    }

    // Create the content first
    const content = `<!DOCTYPE html>
<html style="height: 100%; margin: 0; padding: 0;">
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
      overflow: auto;
    }
    * {
      box-sizing: border-box;
    }
  </style>
</head>
<body style="height: 100%; margin: 0; padding: 20px; overflow: auto;">
  ${html}
  <script>
    // Override dangerous functions
    window.fetch = undefined;
    window.XMLHttpRequest = undefined;
    window.WebSocket = undefined;
    
    try {
      ${code}
    } catch(e) {
      console.error('Execution error:', e);
      window.error = e.message;
    }
  </script>
</body>
</html>`;

    // Create new iframe
    const iframe = document.createElement("iframe");
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.style.display = "block";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "none";
    iframe.style.margin = "0";
    iframe.style.padding = "0";
    iframe.style.overflow = "hidden";
    iframe.setAttribute("scrolling", "no");
    iframe.setAttribute("loading", "eager");

    // Wait for iframe to load
    const handleLoad = () => {
      iframeRef.current = iframe;
      console.log("Preview: Iframe loaded successfully", {
        hasContent: !!iframe.contentDocument,
        bodyContent: iframe.contentDocument?.body?.innerHTML?.substring(0, 100),
      });
    };

    const handleError = (e: ErrorEvent) => {
      console.error("Preview: Iframe error", e);
    };

    iframe.onload = handleLoad;
    iframe.onerror = handleError as any;

    // Set srcdoc BEFORE appending (this ensures it loads when appended)
    iframe.srcdoc = content;
    console.log("Preview: Set srcdoc, content length:", content.length);

    // Append to DOM
    containerRef.current.appendChild(iframe);
    console.log("Preview: Iframe appended to DOM");
    iframeRef.current = iframe;

    // Check if already loaded
    setTimeout(() => {
      if (
        iframe.contentDocument &&
        iframe.contentDocument.readyState === "complete"
      ) {
        handleLoad();
      }
    }, 100);

    return () => {
      if (iframeRef.current && iframeRef.current.parentNode) {
        iframeRef.current.remove();
        iframeRef.current = null;
      }
    };
    // Only update when html, css, or code changes (code will only change when Run Code is clicked)
  }, [html, css, code]);

  return (
    <NeonBorder className="h-full w-full">
      <div
        ref={containerRef}
        className="h-full w-full bg-cyber-dark rounded-lg overflow-hidden"
        style={{
          height: "100%",
          width: "100%",
          minHeight: "400px",
          minWidth: "300px",
          position: "relative",
        }}
      />
    </NeonBorder>
  );
}
