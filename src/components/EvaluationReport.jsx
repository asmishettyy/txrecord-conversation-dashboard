function EvaluationReport() {
  return (
    <div className="bg-white rounded-xl shadow p-3">

      <h2 className="text-lg font-semibold mb-3">
        Evaluation Report
      </h2>

      <div className="space-y-2">

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Chat Etiquettes
          </p>

          <span className="text-sm font-semibold text-green-600">
            80%
          </span>
        </div>

        <div className="w-full h-1 bg-gray-200 rounded-full mb-2">
          <div className="h-1 bg-green-500 rounded-full w-[80%]"></div>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Response Speed
          </p>

          <span className="text-sm font-semibold text-green-600">
            80%
          </span>
        </div>

        <div className="w-full h-1 bg-gray-200 rounded-full mb-2">
          <div className="h-1 bg-green-500 rounded-full w-[80%]"></div>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Empathy & Tone
          </p>

          <span className="text-sm font-semibold text-green-600">
            80%
          </span>
        </div>

        <div className="w-full h-1 bg-gray-200 rounded-full">
          <div className="h-1 bg-green-500 rounded-full w-[80%]"></div>
        </div>

      </div>

    </div>
  );
}

export default EvaluationReport;