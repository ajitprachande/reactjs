import { useEffect, useState } from 'react';

function countDown() {
  const [totalSeconds, setTotalSeconds] = useState(180);  //180=3min, 300=5min, 600=10min

  useEffect(() => {
    const timer = setInterval(() => {
      setTotalSeconds((current) => {
        if (current <= 0) return 0;
        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return (
    <>
      <h1>Countdown Timer</h1>

      <h1>
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </h1>
    </>
  );
}

export default countDown;
