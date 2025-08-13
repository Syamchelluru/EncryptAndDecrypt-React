import { useState } from "react";
import { decryptText } from "../cryptoUtils";
import { Link } from "react-router-dom";
import decryptBg from "../Assets/decry.jpg";
import decImage from "../Assets/DEC.jpg";
import "../App.css";

export default function Decrypt() {
  const [text, setText] = useState("");

  const handleDecrypt = () => {
    if (!text) return;
    const decrypted = decryptText(text);
    setText(decrypted);
  };

  const pasteText = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch {
      alert("Failed to paste from clipboard");
    }
  };

  const copyText = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    alert("Text copied to clipboard!");
  };

  return (
    <div className="decrypt-page" style={{ backgroundImage: `url(${decryptBg})` }}>
      <div className="mainapp">
        <img src={decImage} alt="Decryption Illustration" className="top-image" />
        <p>Decryption goes here...</p>
        <textarea
          placeholder="Enter text to decrypt..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="buttonGroup">
          <button className="btn btn-outline-success" onClick={handleDecrypt}>
            Decrypt
          </button>
          <button className="btn btn-dark" onClick={pasteText}>
            Paste Text
          </button>
          <button className="btn btn-dark" onClick={copyText} disabled={!text}>
            Copy
          </button>
          <Link to="/encrypt" className="btn btn-secondary">
            Go to Encrypt
          </Link>
        </div>
        <Link to="/" className="home-link">Home</Link>
      </div>
    </div>
  );
}
