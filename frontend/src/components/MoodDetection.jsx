import { useRef, useState } from "react";
import RecommendedTracks from "./RecommendedTracks";
import FacialExpression from "./FacialExpression";

const MoodDetection = () => {
  const [songs, setSongs] = useState([]);

  const facialRef = useRef();

  const handleMoodDetect = () => {
    if (facialRef.current) {
      facialRef.current.detectMood();
    }
  };

  return (
    <div className="sm:w-[95%] md:w-[90%] lg:w-[70%] xl:w-[62%] container mx-auto px-[1.8em] py-[1.5em] text-[clamp(10px,4vw,16px)]">
      <h1 className="text-[1.7em] sm:text-[2.2em] font-bold mb-[.4em] sm:mb-[.6em]">
        Live Mood Detection
      </h1>
      <div className="flex flex-col sm:flex-row gap-[1.2em] lg:gap-[1.5em]">
        <div className="sm:w-[40em] lg:w-[25em] xl:w-[22em] h-[14em] bg-gray-200 rounded-xl">
          <FacialExpression setSongs={setSongs} ref={facialRef} />
        </div>
        <div className="sm:py-[1em] flex flex-col gap-[2.2em] sm:gap-[3em]">
          <div className="flex flex-col gap-[.2em]">
            <h3 className="text-[1.2em] sm:text-[1.1em] font-bold">
              Live Mood Detection
            </h3>
            <h2 className=" lg:w-[70%] xl:w-[65%] text-[1.1em] sm:text-[1em] leading-[1.25em]">
              Your current mood is being analyzed in real-time. Enjoy music
              tailored to your feelings
            </h2>
          </div>
          <button
            onClick={() => handleMoodDetect()}
            className="w-fit px-[1em] py-[.25em] text-[1.1em] sm:text-[.9em] text-white bg-purple-700 rounded-xl active:scale-95"
          >
            Start Listening
          </button>
        </div>
      </div>
      <RecommendedTracks songs={songs} />
    </div>
  );
};

export default MoodDetection;
