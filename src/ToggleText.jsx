 import { useState } from "react";
 
 export default function ToggleText() {
  const [showText, setShowText] = useState(true);

  return (
    <div>
      {showText && <p className="text">hi</p>}
      <button className="btn btn-secondary" onClick={() => setShowText(!showText)}>
        {showText ? "hide" : "show"}
      </button>
    </div>
  );
}