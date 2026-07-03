import { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";

function Waveform({ audioUrl, onReady }) {
  const waveformRef = useRef(null);
  const waveSurfer = useRef(null);

  useEffect(() => {
    if (!audioUrl) return;

    if (waveSurfer.current) {
      waveSurfer.current.destroy();
    }

    waveSurfer.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: "#cbd5e1",
      progressColor: "#2563eb",
      cursorColor: "#2563eb",
      height: 60,
      barWidth: 3,
      barGap: 2,
      barRadius: 4,
      responsive: true,
    });

    waveSurfer.current.load(audioUrl);
    waveSurfer.current.on("ready", () => {
  if (onReady) {
    onReady(waveSurfer.current);
  }
});

    return () => {
      if (waveSurfer.current) {
        waveSurfer.current.destroy();
      }
    };
  }, [audioUrl]);

  return (
    <div
      ref={waveformRef}
      className="w-full my-4"
    />
  );
}

export default Waveform;