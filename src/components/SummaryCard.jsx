import { useEffect, useState } from "react";
import { getSummary } from "../services/summaryApi";

function SummaryCard() {
  const [summary, setSummary] = useState("Loading summary...");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const TRANS_ID = "00c6dce7-47da-4620-b448-ab5f0be1fe95";

        const data = await getSummary(TRANS_ID);

        setSummary(
          data.SUMMARY?.[0]?.data || "No summary available."
        );
      } catch (error) {
        console.error(error);
        setSummary("Failed to load summary.");
      }
    }

    fetchSummary();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow p-4">

      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold">
          Summary
        </h2>

        <button
          onClick={() => setExpanded(!expanded)}
          className="text-blue-500 text-sm font-medium hover:underline"
        >
          {expanded ? "View Less" : "View More"}
        </button>
      </div>

      <p
        className={`text-xs text-gray-700 leading-5 ${
          expanded ? "" : "line-clamp-4"
        }`}
      >
        {summary}
      </p>

    </div>
  );
}

export default SummaryCard;