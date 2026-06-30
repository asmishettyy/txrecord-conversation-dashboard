function KeyPhrasesCard({ transcriptData }) {
 const keyPhrases =
  transcriptData?.KEY_PHRASES?.[0]?.data
    ?.split(",")
    .map((phrase) => phrase.trim()) || [];
  return (
    <div className="bg-white rounded-xl shadow p-3 h-56 flex flex-col">

      <h2 className="text-lg font-semibold mb-3">
        Key Phrases
      </h2>

      <div className="flex-1 flex flex-wrap gap-2 overflow-y-auto pr-2">
        {keyPhrases.map((phrase, index) => (
          <span
            key={index}
            className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded-full text-xs font-medium"
          >
            {phrase}
          </span>
        ))}
      </div>

    </div>
  );
}

export default KeyPhrasesCard;