import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function PredictionChart({ probabilities }) {
  if (!probabilities) return null;

  const data = [
    {
      name: "Glioma",
      value: probabilities.Glioma || 0,
    },
    {
      name: "Meningioma",
      value: probabilities.Meningioma || 0,
    },
    {
      name: "Pituitary",
      value: probabilities.Pituitary || 0,
    },
    {
      name: "No Tumor",
      value: probabilities["No Tumor"] || 0,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Bar dataKey="value" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default PredictionChart;