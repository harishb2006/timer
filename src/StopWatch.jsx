import React, { useState, useRef } from "react";

const formatTime = (time) => {
  const hours = String(Math.floor(time / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
};

const StopwatchCard = ({ stopwatch, onStart, onPause, onReset, onLap }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-80 flex flex-col items-center">
      <h2 className="text-xl font-bold mb-4">Stopwatch {stopwatch.id}</h2>
      <div className="text-3xl font-mono mb-4">{formatTime(stopwatch.time)}</div>
      <div className="flex gap-2 mb-4">
        {stopwatch.isRunning ? (
          <button
            onClick={() => onPause(stopwatch.id)}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
          >
            Pause
          </button>
        ) : (
          <button
            onClick={() => onStart(stopwatch.id)}
            className="bg-green-500 text-white px-4 py-2 rounded-lg"
          >
            Start
          </button>
        )}
        <button
          onClick={() => onReset(stopwatch.id)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Reset
        </button>
        <button
          onClick={() => onLap(stopwatch.id)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Lap
        </button>
      </div>
      <div className="w-full">
        {stopwatch.laps.length > 0 && (
          <div className="mt-2">
            <h3 className="font-semibold mb-1">Laps:</h3>
            <ul className="space-y-1">
              {stopwatch.laps.map((lap, index) => (
                <li
                  key={index}
                  className="text-sm bg-gray-100 rounded p-1 text-center"
                >
                  Lap {index + 1}: {formatTime(lap)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

const MultiStopwatch = () => {
  const [stopwatches, setStopwatches] = useState([]);
  const timersRef = useRef({});

  const addStopwatch = () => {
    const newId = stopwatches.length + 1;
    setStopwatches([
      ...stopwatches,
      { id: newId, time: 0, isRunning: false, laps: [] },
    ]);
  };

  const startStopwatch = (id) => {
    setStopwatches((prev) =>
      prev.map((sw) =>
        sw.id === id ? { ...sw, isRunning: true } : sw
      )
    );
    timersRef.current[id] = setInterval(() => {
      setStopwatches((prev) =>
        prev.map((sw) =>
          sw.id === id ? { ...sw, time: sw.time + 1 } : sw
        )
      );
    }, 1000);
  };

  const pauseStopwatch = (id) => {
    clearInterval(timersRef.current[id]);
    setStopwatches((prev) =>
      prev.map((sw) =>
        sw.id === id ? { ...sw, isRunning: false } : sw
      )
    );
  };

  const resetStopwatch = (id) => {
    clearInterval(timersRef.current[id]);
    setStopwatches((prev) =>
      prev.map((sw) =>
        sw.id === id
          ? { ...sw, time: 0, isRunning: false, laps: [] }
          : sw
      )
    );
  };

  const addLap = (id) => {
    setStopwatches((prev) =>
      prev.map((sw) =>
        sw.id === id ? { ...sw, laps: [...sw.laps, sw.time] } : sw
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Multi-Stopwatch</h1>
      <button
        onClick={addStopwatch}
        className="mb-6 bg-indigo-500 text-white px-6 py-2 rounded-lg shadow"
      >
        Add Stopwatch
      </button>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stopwatches.map((stopwatch) => (
          <StopwatchCard
            key={stopwatch.id}
            stopwatch={stopwatch}
            onStart={startStopwatch}
            onPause={pauseStopwatch}
            onReset={resetStopwatch}
            onLap={addLap}
          />
        ))}
      </div>
    </div>
  );
};

export default MultiStopwatch;
