import { useState } from "react";
import QRCode from "react-qr-code";
import "./style.css"; // 👈 link stylesheet

export default function QRCodeGen() {
  const [qrCode, setQrCode] = useState("");
  const [input, setInput] = useState("");

  function downLoadQRCode() {
    const canvas = document.getElementById("qr-gen"); // The canvas id of your QR code
    if (!canvas) return;

    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");

    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "QRCode.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  }

  const handleQrCode = () => {
    setQrCode(input.trim());
  };

  return (
    <div className="qr-container">
      <h1 className="qr-title">🚀 QR Code Generator</h1>

      <div className="qr-input-area">
        <input
          className="qr-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="Enter your text here..."
        />
        <button
          className="qr-btn"
          disabled={!input.trim()}
          onClick={handleQrCode}
        >
          Generate
        </button>
      </div>

      <div className="qr-display">
        {qrCode && (
          <div className="qr-box">
            <QRCode
              id="qr-code-value"
              value={qrCode}
              size={256}
              bgColor="white"
            />
          </div>
        )}
      </div>

    </div>
  );
}
