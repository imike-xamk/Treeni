import React, { useState } from "react";

type ProgressChartEntry = {
  date: string;
  exercise: string;
  weight: number;
};

type ProgressChartProps = {
  data: ProgressChartEntry[];
  selectedExercise: string;
};

function ProgressChart({ data, selectedExercise }: ProgressChartProps) {
  const filteredData = data.filter((item) => item.exercise === selectedExercise);

  return (
    <div>
      {filteredData.map((item) => (
        <div key={item.date}>
          {item.date}: {item.weight} kg
        </div>
      ))}
    </div>
  );
}

const sampleData: ProgressChartEntry[] = [
  { date: "2024-01-01", exercise: "Bench Press", weight: 60 },
  { date: "2024-01-05", exercise: "Bench Press", weight: 65 },
  { date: "2024-01-10", exercise: "Bench Press", weight: 70 },
  { date: "2024-01-15", exercise: "Squat", weight: 100 },
];

export default function App() {
  const [exercise, setExercise] = useState("Bench Press");

  return (
    <div>
      <ProgressChart
        data={sampleData}
        selectedExercise={exercise}
      />
    </div>
  );
}