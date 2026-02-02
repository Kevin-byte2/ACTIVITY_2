const BurnSummary = ({ exercise, duration, calories }) => {
  const totalBurn = duration && calories ? duration * calories : 0;

  return (
    <div className="">
      <h2 className="">
        🔥 Workout Summary
      </h2>
      <p className="">Calories burned details</p>

      <div className="">
        <p className="">
          {exercise || "No exercise entered"}
        </p>

        <h3 className="text-xl font-bold">
          Total Burn:{" "}
          <span className="">
            {totalBurn.toFixed(2)} cal
          </span>
        </h3>
      </div>
    </div>
  );
};

export default BurnSummary;