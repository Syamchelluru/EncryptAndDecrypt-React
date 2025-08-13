import { Link } from "react-router-dom";
import frontImg from "../Assets/front.jpg"; 

export default function Home() {
  return (
    <div
      className="home-page"
      style={{
        backgroundImage: `url(${frontImg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px"
      }}
    >
      <h1 className="heading">
        Encryption <Link to="/encrypt" className="emoji">&#128274;</Link>
      </h1>
      <h1 className="heading">
        Decryption <Link to="/decrypt" className="emoji">&#128275;</Link>
      </h1>
      <p>Click on the symbol to access...</p>
    </div>
  );
}
