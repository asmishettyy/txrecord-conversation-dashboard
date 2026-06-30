import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function SentimentGraph() {
  const data = [
    {
      time: "Start",
      sentiment: 30
    },
    {
      time: "25%",
      sentiment: 50
    },
    {
      time: "50%",
      sentiment: 70
    },
    {
      time: "75%",
      sentiment: 85
    },
    {
      time: "End",
      sentiment: 95
    }
  ];

  return (
    <div className="bg-white rounded-3xl shadow p-6">

      <h2 className="text-gray-500 text-lg mb-4">
        Sentiment Journey
      </h2>

      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data}>

          <XAxis dataKey="time" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="sentiment"
            stroke="#22c55e"
            strokeWidth={4}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default SentimentGraph;