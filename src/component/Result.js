function Result({ points, hightsScore, maxPoints, dispatch }) {
  const persentage = Math.ceil((points / maxPoints) * 100);
  let emoji;
  if (points === 100) emoji = "🥇";
  if (points >= 80 && points < 100) emoji = "🎉";
  if (points >= 50 && points < 80) emoji = "🫡";
  if (points > 0 && points < 50) emoji = "😶‍🌫️";
  if (points === 0) emoji = "🥲";
  return (
    <>
      <p className="result">
        <span>{emoji} </span>your Score is :<strong> {points}</strong> OF{" "}
        {maxPoints} (% {persentage})
      </p>
      <p className="highscore ">Hights Score : ( {hightsScore} ) points </p>
      <div style={{ display: "flex", justifyContent: "end" }}>
        <button
          className="btn btn-ui"
          onClick={() => dispatch({ type: "RestartQuiz" })}
        >
          Restart Quiz
        </button>
      </div>
    </>
  );
}

export default Result;
