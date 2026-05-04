import React from "react";

type ProgressData = {
  date: string;
  exercise: string;
  weight: number;
};

type ProgressChartProps = {
  data: ProgressData[];
  selectedExercise: string;
};

const ProgressChart: React.FC<ProgressChartProps> = ({ data, selectedExercise }) => (
  <div>
    <h2>{selectedExercise} Progress</h2>
    <ul>
      {data.map((item) => (
        <li key={item.date}>
          {item.date}: {item.weight} kg
        </li>
      ))}
    </ul>
  </div>
);

const data = [
  { date: "2024-01-01", exercise: "Bench Press", weight: 60 },
  { date: "2024-01-05", exercise: "Bench Press", weight: 65 },
  { date: "2024-01-10", exercise: "Bench Press", weight: 70 },
];

function App() {
  return (
    <div style={{ padding: 20 }}>
      <ProgressChart data={data} selectedExercise="Bench Press" />
    </div>
  );
}

export default App;