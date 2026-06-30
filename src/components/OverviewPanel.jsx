import KeyPhrasesCard from "./KeyPhrasesCard";
import ScoreCard from "./ScoreCard";
import SentimentCard from "./SentimentCard";
import DurationCard from "./DurationCard";
import SummaryCard from "./SummaryCard";
import EvaluationReport from "./EvaluationReport";

function OverviewPanel({ transcriptData, duration }) {
  return (
    <div className="space-y-2">

      {/* Top Row */}
      <div className="grid grid-cols-2 gap-2">
        <ScoreCard />
        <SentimentCard transcriptData={transcriptData} />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-2 gap-2">
     <DurationCard duration={duration} />

        <div className="bg-white rounded-xl shadow p-3 flex justify-between items-center">

          <div>
            <h2 className="text-sm text-gray-500">
              ZT Failed
            </h2>

            <p className="text-xs text-gray-400">
              Violations
            </p>
          </div>

          <h1 className="text-xl font-bold text-red-500">
            None
          </h1>

        </div>
      </div>

      <SummaryCard />

      <EvaluationReport />

      <KeyPhrasesCard transcriptData={transcriptData} />

    </div>
  );
}

export default OverviewPanel;