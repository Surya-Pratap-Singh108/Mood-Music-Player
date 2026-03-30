import { useEffect, useRef, useState } from "react";
import { init,detect } from "../utils/utils";
export default function FaceExpression({onClick=()=>{ }}) {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const animationRef = useRef(null);
  const streamRef = useRef(null);

  const [expression, setExpression] = useState("Detecting...");
  

  useEffect(() => {

   

    init({videoRef,landmarkerRef,streamRef});

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject
          .getTracks()
          .forEach((track) => track.stop());
      }
    };
  }, []);

  function handleClick(){
    const expression=detect({videoRef,landmarkerRef,animationRef,setExpression});
    onClick(expression);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        style={{
          width: "400px",
          borderRadius: "12px",
          transform: "scaleX(-1)", // selfie-style mirror (optional)
        }}
      />
      <h1>{expression}</h1>
      <br />
      <button className="btn" onClick={handleClick}>Detect Expression</button>
    </div>
  );
}