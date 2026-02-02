import { useState } from "react";
import WorkoutForm from "./components/WorkoutForm";
import BurnSummary from "./components/BurnSummary";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCalories("");
  };

  return (
    <div className="min-h-screen bg-[#f6f3f1] flex items-center justify-center">
      <div className="max-w-4xl w-full px-6">
        <h1 className="text-2xl font-bold text-center mb-2">Workout Tracker</h1>
        <p className="text-center text-gray-500 mb-6">
          Enter workout details to calculate calories burned
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <WorkoutForm
            exercise={exercise}
            setExercise={setExercise}
            duration={duration}
            setDuration={setDuration}
            calories={calories}
            setCalories={setCalories}
            clearLog={clearLog}
          />

          <BurnSummary
            exercise={exercise}
            duration={duration}
            calories={calories}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

