import "./header.css";
import mm from "../../assets/mm.png";

export default function Header() {
  return (
    <>
      <div id="header-section">
        <img src={mm} alt="majora's mask" />
        <div className="header-text">
          <h1>Zelda Majora's Mask</h1>
          <h2>a guide to collect all masks</h2>
        </div>
      </div>
    </>
  );
}
