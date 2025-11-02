import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title
);

const BloodPressureChart = ({ records }) => {
  const labels = records.map((item) => `${item.month}, ${item.year}`);
  console.log("labels: ", labels);
  const systolicValues = records.map(
    (item) => item.blood_pressure.systolic.value
  );
  const diastolicValues = records.map(
    (item) => item.blood_pressure.diastolic.value
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicValues,
        borderColor: "#E66FD2",
        backgroundColor: "#d46dd3",
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        fill: false,
      },
      {
        label: "Diastolic",
        data: diastolicValues,
        borderColor: "#8C6FE6",
        backgroundColor: "#6e57e0",
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "right",
        labels: { usePointStyle: true, pointStyle: "circle" },
      },
      title: {
        display: true,
        text: "Blood Pressure",
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.raw} mmHg`,
        },
      },
    },
    scales: {
      y: {
        min: 60,
        max: 200,
        ticks: { stepSize: 20 },
      },
    },
  };

  return <Line style={{backgroundColor:"#F4F0FE"}} data={data} options={options} />;
};

export default BloodPressureChart;
