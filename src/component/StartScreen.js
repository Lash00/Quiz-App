function StartScreen({ questionsNum, dispatch }) {
  return (
    <div className="start">
      <h2>Welcome With The React Quiz...! </h2>
      <h3>{questionsNum} questions to test your react mastre</h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "StartQuiz" })}
      >
        Lets Start...💫
      </button>
    </div>
  );
}

export default StartScreen;
