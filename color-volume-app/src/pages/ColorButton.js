import { useState } from "react";

function ColorButton() {
  const colors = ["red", "green", "blue", "purple", "orange"];
  const [bgColor, setBgColor] = useState("white");

  const changeColor = () => {
    const random = Math.floor(Math.random() * colors.length);
    setBgColor(colors[random]);
  };

  return (
    <div style={{ backgroundColor: bgColor, padding: "30px", margin: "20px", borderRadius: "10px" }}>
      <h2>🎨 Background Color Changer</h2>
      <button onClick={changeColor}>Change Color</button>
    </div>
  );
}

export default ColorButton;
