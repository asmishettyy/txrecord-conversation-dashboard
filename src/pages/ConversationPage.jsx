import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import TranscriptPanel from "../components/TranscriptPanel";
import OverviewPanel from "../components/OverviewPanel";
import { getTranscript } from "../services/transcriptApi";

function ConversationPage() {
  const [transcriptData, setTranscriptData] = useState(null);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    async function fetchData() {
      const TRANS_ID = "00c6dce7-47da-4620-b448-ab5f0be1fe95";

      const data = await getTranscript(TRANS_ID);

      setTranscriptData(data);
    }

    fetchData();
  }, []);

  return (
    <div className="bg-slate-100 min-h-screen flex">

      <Sidebar />

      <div className="flex-1 p-4 flex gap-3">

        {/* Left Side */}
        <div className="w-[60%]">
          <TranscriptPanel setDuration={setDuration} />
        </div>

        {/* Right Side */}
        <div className="w-[40%]">
          <OverviewPanel
            transcriptData={transcriptData}
            duration={duration}
          />
        </div>

      </div>

    </div>
  );
}

export default ConversationPage;