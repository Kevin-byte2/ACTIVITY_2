const WorkoutForm = ({
  exercise,
  setExercise,
  duration,
  setDuration,
  calories,
  setCalories,
  clearLog
}) => {
  return (
    <div className="">
      <h2 className="">
        🏋️ Workout Details
      </h2>

      <label className="">Exercise Name</label>
      <input
        type="text"
        placeholder=""
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
        className=""
      />

      <label className="text-sm font-medium">Duration (Minutes)</label>
      <input
        type="number"
        placeholder="Enter duration in minutes"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className=""
      />

      <label className="text-sm font-medium">Calories Per Minute</label>
      <input
        type="number"
        placeholder="Enter calories per minute"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        className=""
      />

      <button
        onClick={clearLog}
        className=""
      >
        Clear Log
      </button>
    </div>
  );
};

export default WorkoutForm;