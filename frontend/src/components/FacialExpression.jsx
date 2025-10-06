import React, { useEffect, useRef } from "react";
import * as faceapi from "face-api.js";

export default function FacialExpression() {
  const videoRef = useRef();

  const loadModels = async () => {
    await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
    await faceapi.nets.faceExpressionNet.loadFromUri("/models");
  };

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch(console.error);
  };

  async function detectMood() {
    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (detections.length) {
      let maxValue = 0;
      let _expression = "";

      for (const expression of Object.keys(detections[0].expressions)) {
        if (detections[0].expressions[expression] > maxValue) {
          maxValue = detections[0].expressions[expression];
          _expression = expression;
        }
      }
      console.log(_expression);
    } else {
      console.log("no face detected");
    }
  }

  useEffect(() => {
    loadModels().then(() => startVideo());
  }, []);

  return (
    <div className="flex items-center">
      <video ref={videoRef} autoPlay muted />;
      <button onClick={() => detectMood()} className="px-4 py-2 bg-gray-500">
        detect expresstion
      </button>
    </div>
  );
}
