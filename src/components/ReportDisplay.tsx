import React, { useState } from "react";

interface ReportDisplayProps {
  reportData: string;
}

const ReportDisplay: React.FC<ReportDisplayProps> = ({ reportData }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!reportData) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(reportData);
      } else {
        // fallback for older browsers
        const el = document.createElement("textarea");
        el.value = reportData;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // тихо ігноруємо помилку
      setCopied(false);
    }
  };

  return (
    <div style={{ border: "1px solid #eee", padding: 12, borderRadius: 6 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 16 }}>Generated Report</h2>
        <div>
          <button
            onClick={handleCopy}
            disabled={!reportData}
            style={{ padding: "6px 10px", marginLeft: 8 }}
          >
            Copy
          </button>
          {copied && (
            <span style={{ marginLeft: 8, color: "green" }}>Copied!</span>
          )}
        </div>
      </div>
      <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{reportData}</pre>
    </div>
  );
};

export default ReportDisplay;
