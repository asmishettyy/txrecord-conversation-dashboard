import { useEffect, useRef, useState } from "react";
import Waveform from "./Waveform";
import { getTranscript } from "../services/transcriptApi";
import { getAudio } from "../services/audioApi";

function TranscriptPanel({ setDuration }) {
  const [conversation, setConversation] = useState([]);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setAudioDuration] = useState(0);
  const audioRef = useRef(null);
  const waveSurferRef = useRef(null);

  useEffect(() => {
    async function fetchTranscript() {
      try {
        // Hardcoded transcript ID for testing
        const TRANS_ID = "00c6dce7-47da-4620-b448-ab5f0be1fe95";

        // Fetch transcript
        const data = await getTranscript(TRANS_ID);
        console.log(data);
        const transcript = data.TRANSCRIPT_CONVERSATION || [];
        setConversation(transcript);

        // Fetch audio
        const audioBlob = await getAudio(TRANS_ID);
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);

      } catch (err) {
        console.error("Transcript/Audio Error:", err);
      }
    }

    fetchTranscript();

    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, []);

  
const formatTime = (time) => {
  if (isNaN(time)) return "00:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};const handlePlayPause = () => {
  if (!waveSurferRef.current) return;

  waveSurferRef.current.playPause();
  setIsPlaying(waveSurferRef.current.isPlaying());
};

  return (
    <div className="bg-white rounded-xl shadow p-4">

      {/* Header */}
      <h2 className="text-2xl font-bold mb-4">
        Conversation Transcript
      </h2>

      {/* Audio Controls */}
      <div className="flex items-center gap-4 mb-4">

        <button
  onClick={() => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(
        0,
        audioRef.current.currentTime - 10
      );
    }
  }}
  className="text-xl"
>
  ⏮
</button>

<button
  onClick={handlePlayPause}
  className="bg-blue-500 text-white w-10 h-10 rounded-full text-lg"
>
  {isPlaying ? "⏸" : "▶"}
</button>

<button
  onClick={() => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(
        duration,
        audioRef.current.currentTime + 10
      );
    }
  }}
  className="text-xl"
>
  ⏭
</button>

<span className="font-semibold text-sm">
  {formatTime(currentTime)} / {formatTime(duration)}
</span>

      </div>

{/* Progress Bar */}
<input
  type="range"
  min="0"
  max={duration || 0}
  value={currentTime}
  onChange={(e) => {
    const newTime = Number(e.target.value);

    setCurrentTime(newTime);

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  }}
  className="w-full mb-4"
/>

<Waveform
  audioUrl={audioUrl}
  onReady={(wave) => {
    waveSurferRef.current = wave;

    wave.on("timeupdate", (time) => {
      setCurrentTime(time);
    });

    wave.on("finish", () => {
      setIsPlaying(false);
      setCurrentTime(0);
    });
  }}
/>

  <audio
  ref={audioRef}
  src={audioUrl}
  onTimeUpdate={() => setCurrentTime(audioRef.current.currentTime)}
  onLoadedMetadata={() => {
  if (audioRef.current) {
    setAudioDuration(audioRef.current.duration);
    setDuration(audioRef.current.duration);
  }
}}
  onEnded={() => {
    setIsPlaying(false);
    setCurrentTime(0);
  }}
/>

      {/* Conversation */}
      <div className="text-center text-gray-500 mb-4">
        ───── Conversation ─────
      </div>

      {/* Scrollable Transcript */}
      <div className="h-[420px] overflow-y-auto pr-2">

        {conversation.map((item, index) => (
          <div
            key={index}
            className={`rounded-lg p-2 mb-2 border ${
              item.speaker === "0"
                ? "bg-blue-50"
                : "bg-green-50"
            }`}
          >
            <div className="flex justify-between items-center mb-1">

              <h3
                className={`text-sm font-semibold ${
                  item.speaker === "0"
                    ? "text-blue-600"
                    : "text-green-600"
                }`}
              >
                {item.speaker === "0"
                  ? "Agent"
                  : "Customer"}
              </h3>

              <span className="text-xs text-gray-500">
                {Number(item.starttime).toFixed(1)}s
              </span>

            </div>

            <p className="text-xs leading-5 break-words">
              {item.data}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TranscriptPanel;