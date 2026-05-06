function Options({ quastion, answer, dispatch }) {
  console.log(quastion.correctOption);
  console.log(answer);
  return (
    <div className="options">
      {quastion.options.map((opt, i) => (
        <button
          className={`btn btn-option ${i === answer ? "answer" : ""} ${answer !== null ? (i === quastion.correctOption ? "correct " : "wrong") : ""}`}
          key={i}
          onClick={() => dispatch({ type: "NewAnswer", payload: i })}
          disabled={answer !== null}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export default Options;
