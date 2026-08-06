import "./maskSelectionArea.css";
import masks from "../../data/masks";
import { useState } from "react";

export default function MaskSelectionArea() {
  const [selectedMask, setSelectedMask] = useState(null);

  function handleClick(mask) {
    setSelectedMask(mask);
  }

  const maskInfo = selectedMask && (
    <div id="overlay">
      <div id="overlay-content">
        <img src={selectedMask.image} />
        <h1>{selectedMask.name}</h1>
        <h2>{selectedMask.location}</h2>
        <h3>{selectedMask.canObtain}</h3>
        <p>{selectedMask.guide}</p>
        <button onClick={() => setSelectedMask(null)}>Dismiss</button>
      </div>
    </div>
  );

  return (
    <>
      <div id="mask-selection-area-text">
        <h1>Please select the mask we are getting!</h1>
        <div id="mask-buttons">
          {masks.map((mask) => {
            return (
              <div key={mask.name}>
                <button onClick={() => handleClick(mask)}>
                  <img src={mask.image} />
                  <p>{mask.name}</p>
                </button>
              </div>
            );
          })}
        </div>
        {maskInfo}
      </div>
    </>
  );
}
