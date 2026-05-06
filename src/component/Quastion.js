import Options from "./Options";
import Points from "./Points";
import Timer from "./Timer";

function Quastion({
  quastion,
  index,
  questionsNum,
  answer,
  dispatch,
  totallPoints,
  points,
  secondRemaning,
}) {
  return (
    <div>
      <Points
        index={index}
        totallPoints={totallPoints}
        questionsNum={questionsNum}
        points={points}
        answer={answer}
      />
      <h4>{quastion.question}</h4>
      <Options quastion={quastion} answer={answer} dispatch={dispatch} />
      <footer style={{ display: "flex", justifyContent: "space-between" }}>
        <Timer secondRemaning={secondRemaning} dispatch={dispatch} />
        {answer !== null && (
          <div>
            {index < questionsNum - 1 ? (
              <button
                className="btn btn-ui"
                onClick={() => dispatch({ type: "NextQuastion" })}
              >
                Next
              </button>
            ) : (
              <button
                className="btn btn-ui"
                onClick={() => dispatch({ type: "FinishQuez" })}
              >
                Finished Exam
              </button>
            )}
          </div>
        )}
      </footer>
    </div>
  );
}

export default Quastion;
