import { useState } from "react";

function VolumeControl() {
  const [volume, setVolume] = useState(50);

  return (
    <div style={{ padding: "30px", margin: "20px", border: "1px solid gray", borderRadius: "10px" }}>
      <h2>🔊 Volume Control</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={volume}
        onChange={(e) => setVolume(e.target.value)}
      />
      <p>Current Volume: {volume}%</p>
    </div>
  );
}

export default VolumeControl;
