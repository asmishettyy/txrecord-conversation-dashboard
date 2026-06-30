function SentimentCard({ transcriptData }) {
  const overallSentiment =
  transcriptData?.SENTIMENT_OVERALL?.[0]?.data || "Loading...";
  return (
    <div className="bg-white rounded-xl shadow p-2 h-28">

      <h2 className="text-sm text-gray-500 mb-2">
        Sentiment Journey
      </h2>

      <div className="space-y-1 text-xs">

        <div className="flex justify-between items-center">
          <span>Beginning</span>
         <span>{overallSentiment}</span>
        </div>

        <div className="flex justify-between items-center">
          <span>Middle</span>
          <span>{overallSentiment}</span>
        </div>

        <div className="flex justify-between items-center">
          <span>End</span>
       <span>{overallSentiment}</span>
        </div>

      </div>

      <div className="mt-2">
        <div className="w-full h-1 bg-gray-200 rounded-full">
          <div className="bg-green-500 h-1 rounded-full w-[90%]"></div>
        </div>
      </div>

    </div>
  );
}

export default SentimentCard;