import { useEffect, useReducer } from "react";
import Header from "./component/Header";
import Main from "./component/main";
import Loader from "./component/Loader";
import Error from "./component/Error";
import StartScreen from "./component/StartScreen";
import Quastion from "./component/Quastion";
import Result from "./component/Result";
// import Points from "./component/Points";
let initState = {
  // loding: false, we will not use this way rather than it we will use the status way;
  questions: [],
  // loading,error,ready,active,finished
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  hightsScore: 0,
  secondRemaning: null,
};
function reducer(state, action) {
  switch (action.type) {
    case "dataRecived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailled":
      return { ...state, status: "error" };
    case "StartQuiz":
      const secondPerQuestion = 30;
      return {
        ...state,
        status: "active",
        secondRemaning: state.questions.length * secondPerQuestion,
      };
    case "NextQuastion":
      return { ...state, index: state.index + 1, answer: null };
    case "NewAnswer":
      const question = state.questions.at(state.index);
      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    case "FinishQuez":
      const hightPoints = Math.max(state.points, state.hightsScore);
      return { ...state, status: "finished", hightsScore: hightPoints };
    case "RestartQuiz":
      return {
        ...initState,
        status: "ready",
        questions: state.questions,
        hightsScore: state.hightsScore,
      };
    case "TimeOut":
      return {
        ...state,
        secondRemaning: state.secondRemaning - 1,
        status: state.secondRemaning === 0 ? "finished" : state.status,
      };
    default:
      throw new Error("the action is unknown");
  }
}

function App() {
  const [
    { status, questions, index, answer, points, hightsScore, secondRemaning },
    dispatch,
  ] = useReducer(reducer, initState);
  const totallPoints = questions.reduce(
    (Tpoints, q) => (Tpoints += q.points),
    0,
  );
  console.log(`totallPoints : ${totallPoints}`);
  useEffect(() => {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataRecived", payload: data }))
      .catch((err) => dispatch({ type: "dataFailled" }))
      .finally(() => console.log({ questions, status }));

    // async function getData() {
    //   let data = await fetch("http://localhost:8000/questions");
    //   let res = await data.json();
    //   console.log(res);
    // }
    // getData();
  }, []);
  return (
    <div className="app">
      <Header />
      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <div>
            <StartScreen questionsNum={questions.length} dispatch={dispatch} />
          </div>
        )}
        {status === "active" && (
          <Quastion
            quastion={questions[index]}
            questionsNum={questions.length}
            index={index}
            answer={answer}
            dispatch={dispatch}
            totallPoints={totallPoints}
            points={points}
            secondRemaning={secondRemaning}
          />
        )}
        {status === "finished" && (
          <Result
            points={points}
            hightsScore={hightsScore}
            maxPoints={totallPoints}
            dispatch={dispatch}
          />
        )}
      </Main>
    </div>
  );
}

export default App;
