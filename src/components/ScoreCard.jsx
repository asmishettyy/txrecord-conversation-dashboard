function ScoreCard() {
  return (
    <div className="bg-white rounded-xl shadow p-2 h-28 flex flex-col items-center justify-center">

      <h2 className="text-gray-500 text-sm mb-1">
        Overall Score
      </h2>

      <div className="w-16 h-16 rounded-full border-[6px] border-green-500 flex items-center justify-center">

        <div className="text-center">
          <h1 className="text-xl font-bold text-green-600 leading-none">
            92%
          </h1>

          <p className="text-[10px] text-gray-500">
            Excellent
          </p>
        </div>

      </div>

    </div>
  );
}

export default ScoreCard;