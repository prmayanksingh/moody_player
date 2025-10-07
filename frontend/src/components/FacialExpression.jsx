import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import * as faceapi from "face-api.js";
import axios from "axios";

const FacialExpression = forwardRef(({ setSongs }, ref) => {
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

      axios
        .get(`http://localhost:3000/songs?mood=${_expression}`)
        .then((res) => {
          setSongs(res.data.songs);
        });
    } else {
      console.log("no face detected");
    }
  }

  useImperativeHandle(ref, () => ({
    detectMood,
  }));

  useEffect(() => {
    loadModels().then(() => startVideo());
  }, []);

  return (
    <video
      className="w-full h-full rounded-xl object-cover"
      ref={videoRef}
      autoPlay
      muted
    />
  );
});

export default FacialExpression;
