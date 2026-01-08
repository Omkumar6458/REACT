import { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(id); // cleanup
  }, []);

  
return (
  <>
    <h2>Timer : {seconds} </h2>



  </>
);

}

export default Timer;
