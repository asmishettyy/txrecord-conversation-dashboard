function DurationCard({ duration }) {

  const formatDuration = (seconds) => {
    if (!seconds) return "00m 00s";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
  };

  return (
    <div className="bg-white rounded-xl shadow p-3 flex justify-between items-center">

      <div>
        <h2 className="text-sm text-gray-500">
          Handling Time
        </h2>

        <p className="text-xs text-gray-400">
          Total Call
        </p>
      </div>

      <h1 className="text-2xl font-bold text-blue-600">
        {formatDuration(duration)}
      </h1>

    </div>
  );
}

export default DurationCard;