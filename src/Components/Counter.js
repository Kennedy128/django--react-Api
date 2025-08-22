import { useState, useEffect } from "react";

function BackgroundChanger() {
  const [color, setColor] = useState("white");
  const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      setColor(randomColor);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ backgroundColor: color, height: "100vh", textAlign: "center", paddingTop: "50px" }}>
      <h1>Background Changer</h1>
      <p>Current Color: {color}</p>
    </div>
  );
}

export default BackgroundChanger;
