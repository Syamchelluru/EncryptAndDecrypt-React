import { useState } from "react";
import { encryptText } from "../cryptoUtils";
import { Link } from "react-router-dom";
import encryptBg from "../Assets/encryp.png";
import "../App.css";

export default function Encrypt() {
  const [text, setText] = useState("");

  const handleEncrypt = () => {
    if (!text) return;
    const encrypted = encryptText(text);
    setText(encrypted);
  };

  const copyText = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    alert("Encrypted text copied to clipboard!");
  };

  return (
    <div className="encrypt-page" style={{ backgroundImage: `url(${encryptBg})` }}>
      <div className="mainapp">
        <img src={encryptBg} alt="Encryption Illustration" className="top-image" />
        <p>Encryption goes here...</p>
        <textarea
          placeholder="Enter text to encrypt..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="buttonGroup">
          <button className="btn btn-outline-success" onClick={handleEncrypt}>
            Encrypt
          </button>
          <button className="btn btn-dark" onClick={copyText} disabled={!text}>
            Copy
          </button>
          <Link to="/decrypt" className="btn btn-secondary">
            Go to Decrypt
          </Link>
        </div>
        <Link to="/" className="home-link">Home</Link>
      </div>
    </div>
  );
}
