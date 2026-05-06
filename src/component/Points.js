function Points({ index, totallPoints, questionsNum, points, answer }) {
  return (
    <div className="progress">
      <progress max={questionsNum} value={index + Number(answer !== null)} />
      <span>
        <p>
          Questions <strong>{index + 1}</strong>/{questionsNum}
        </p>
      </span>
      <span>
        <strong> {points}</strong>/{totallPoints} points{" "}
      </span>
    </div>
  );
}

export default Points;
