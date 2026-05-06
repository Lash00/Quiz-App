import { useEffect } from "react";

function Timer({ secondRemaning, dispatch }) {
  const mints = Math.floor(secondRemaning / 60);
  const sec = secondRemaning % 60;
  useEffect(() => {
    const timer = setInterval(() => {
      //   console.log("tick");
      dispatch({ type: "TimeOut" });
    }, 1000);

    //clean up function z
    return () => clearInterval(timer);
  }, [dispatch]);

  return (
    <div className="timer">
      {mints < 10 && 0}
      {mints}:{sec < 10 && 0}
      {sec}
    </div>
  );
}

export default Timer;
