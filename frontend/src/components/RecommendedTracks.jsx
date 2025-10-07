import React, { useEffect, useState } from "react";

const RecommendedTracks = ({ songs }) => {
  const [IsPlaying, setIsPlaying] = useState(null);

  const handlePlayPause = (index) => {
    if (IsPlaying === index) {
      setIsPlaying(null);
    } else {
      setIsPlaying(index);
    }
  };

  useEffect(() => {
    setIsPlaying(null);
  }, [songs]);

  return (
    <div className="mt-[2.2em] flex flex-col gap-[1.2em]">
      <h1 className="text-[1.6em] font-bold tracking-tight">
        Recommended Tracks
      </h1>
      <div className="flex flex-col gap-[1.2em]">
        {songs.map((song, index) => (
          <div key={index} className="flex items-center justify-between">
            <div>
              <h2 className="text-[1.2em]">{song.title}</h2>
              <h3 className="text-[.8em]">{song.artist}</h3>
            </div>
            <div>
              {IsPlaying === index && (
                <audio src={song.audio} autoPlay className="hidden"></audio>
              )}
              <button
                onClick={() => {
                  handlePlayPause(index);
                }}
              >
                {IsPlaying === index ? (
                  <i className="ri-pause-large-line text-2xl"></i>
                ) : (
                  <i className="ri-play-large-line text-2xl"></i>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedTracks;
