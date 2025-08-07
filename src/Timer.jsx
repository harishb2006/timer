import React, { useState, useEffect, useRef } from 'react';
import alarmSound from './assets/Chikitu-Vibe-MassTamilan.dev.mp3';

const TimerCard = ({ timer, onDelete, onToggle, onReset, onEdit, onUpdateTime }) => {
  const [editHours, setEditHours] = useState(timer.hours);
  const [editMinutes, setEditMinutes] = useState(timer.minutes);
  const [editSeconds, setEditSeconds] = useState(timer.seconds);

  const handleSaveEdit = () => {
    const hours = Math.max(0, Math.min(23, parseInt(editHours) || 0));
    const minutes = Math.max(0, Math.min(59, parseInt(editMinutes) || 0));
    const seconds = Math.max(0, Math.min(59, parseInt(editSeconds) || 0));
    if (hours === 0 && minutes === 0 && seconds === 0) {
      alert('Please set a time greater than 0 seconds');
      return;
    }
    onUpdateTime(timer.id, hours, minutes, seconds);
    onEdit();
  };

  const handleCancelEdit = () => {
    setEditHours(timer.hours);
    setEditMinutes(timer.minutes);
    setEditSeconds(timer.seconds);
    onEdit();
  };

  const formatTime = (h, m, s) =>
    `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;

  const getTotalSeconds = () => timer.hours * 3600 + timer.minutes * 60 + timer.seconds;
  const getOriginalTotalSeconds = () => timer.originalHours * 3600 + timer.originalMinutes * 60 + timer.originalSeconds;
  const getProgressPercentage = () => {
    const original = getOriginalTotalSeconds();
    const current = getTotalSeconds();
    return original > 0 ? ((original - current) / original) * 100 : 0;
  };

  return (
    <div
      className={`
        bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] border-2 relative overflow-hidden
        ${timer.isRunning ? 'border-emerald-400 shadow-emerald-200' : 'border-gray-200'}
      `}
    >
      {getOriginalTotalSeconds() > 0 && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-200">
          <div
            className={`h-full transition-all duration-1000 ${timer.isRunning ? 'bg-emerald-500' : 'bg-gray-400'}`}
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Timer #{timer.id}
        </h3>
        <button
          onClick={onDelete}
          className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 hover:scale-110 transform"
        >
          ×
        </button>
      </div>

      <div className="text-center mb-2">
        <span className="text-sm text-gray-500">
          Original: {formatTime(timer.originalHours, timer.originalMinutes, timer.originalSeconds)}
        </span>
      </div>

      <div className="text-center mb-6">
        {timer.isEditing ? (
          <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <label className="block text-sm font-medium text-gray-600 mb-2">Hours (0-23)</label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={editHours}
                  onChange={(e) => setEditHours(Math.max(0, Math.min(23, parseInt(e.target.value) || 0)))}
                  className="w-full p-2 border rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="text-center">
                <label className="block text-sm font-medium text-gray-600 mb-2">Minutes (0-59)</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={editMinutes}
                  onChange={(e) => setEditMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  className="w-full p-2 border rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="text-center">
                <label className="block text-sm font-medium text-gray-600 mb-2">Seconds (0-59)</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={editSeconds}
                  onChange={(e) => setEditSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  className="w-full p-2 border rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex justify-center gap-4">
              <button onClick={handleSaveEdit} className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-4 rounded-lg">
                Save
              </button>
              <button onClick={handleCancelEdit} className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 px-4 rounded-lg">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="text-4xl font-mono font-bold text-gray-800 mb-4">
              {formatTime(timer.hours, timer.minutes, timer.seconds)}
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={onToggle}
                className={`py-2 px-4 rounded-lg font-semibold text-white ${
                  timer.isRunning ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-emerald-500 hover:bg-emerald-600'
                }`}
              >
                {timer.isRunning ? 'Pause' : 'Start'}
              </button>
              <button onClick={onEdit} className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg">
                Edit
              </button>
              <button onClick={onReset} className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg">
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TimerApp = () => {
  const [timers, setTimers] = useState([]);
  const [newTimerHours, setNewTimerHours] = useState(0);
  const [newTimerMinutes, setNewTimerMinutes] = useState(5);
  const [newTimerSeconds, setNewTimerSeconds] = useState(0);
  const [nextId, setNextId] = useState(1);
  const [activeAlarms, setActiveAlarms] = useState([]);
  const audioRef = useRef(null);

  // Function to play alarm sound
  const playAlarmSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Reset audio to beginning
      audioRef.current.play().catch(error => {
        console.log('Audio play failed:', error);
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prev) =>
        prev.map((t) => {
          if (t.isRunning && !t.isAlarming) {
            const totalSeconds = t.hours * 3600 + t.minutes * 60 + t.seconds;
            if (totalSeconds > 0) {
              const newTotal = totalSeconds - 1;
              return {
                ...t,
                hours: Math.floor(newTotal / 3600),
                minutes: Math.floor((newTotal % 3600) / 60),
                seconds: newTotal % 60,
              };
            } else {
              // Timer ends
              playAlarmSound(); // Play alarm sound
              setActiveAlarms((prevAlarms) =>
                prevAlarms.includes(t.id) ? prevAlarms : [...prevAlarms, t.id]
              );
              return { ...t, isRunning: false, isAlarming: true };
            }
          }
          return t;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addTimer = () => {
    const hours = Math.max(0, Math.min(23, parseInt(newTimerHours) || 0));
    const minutes = Math.max(0, Math.min(59, parseInt(newTimerMinutes) || 0));
    const seconds = Math.max(0, Math.min(59, parseInt(newTimerSeconds) || 0));
    if (hours === 0 && minutes === 0 && seconds === 0) {
      alert('Please set a time greater than 0 seconds');
      return;
    }
    setTimers([
      ...timers,
      {
        id: nextId,
        hours,
        minutes,
        seconds,
        originalHours: hours,
        originalMinutes: minutes,
        originalSeconds: seconds,
        isRunning: false,
        isEditing: false,
        isAlarming: false,
      },
    ]);
    setNextId(nextId + 1);
    setNewTimerHours(0);
    setNewTimerMinutes(5);
    setNewTimerSeconds(0);
  };

  const deleteTimer = (id) => setTimers(timers.filter((t) => t.id !== id));
  const toggleTimer = (id) => setTimers(timers.map((t) => (t.id === id ? { ...t, isRunning: !t.isRunning } : t)));
  const resetTimer = (id) =>
    setTimers(
      timers.map((t) =>
        t.id === id
          ? {
              ...t,
              hours: t.originalHours,
              minutes: t.originalMinutes,
              seconds: t.originalSeconds,
              isRunning: false,
              isAlarming: false,
            }
          : t
      )
    );
  const editTimer = (id) => setTimers(timers.map((t) => (t.id === id ? { ...t, isEditing: !t.isEditing } : t)));
  const updateTime = (id, h, m, s) =>
    setTimers(
      timers.map((t) =>
        t.id === id
          ? {
              ...t,
              hours: h,
              minutes: m,
              seconds: s,
              originalHours: h,
              originalMinutes: m,
              originalSeconds: s,
            }
          : t
      )
    );
  const stopAlarm = (id) => {
  // Stop the alarm visually and functionally
  setTimers(timers.map((t) => (t.id === id ? { ...t, isAlarming: false } : t)));
  setActiveAlarms((prev) => prev.filter((alarmId) => alarmId !== id));

  // Stop the audio
  if (audioRef.current) {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  }
};


  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Hidden audio element for alarm sound */}
      <audio ref={audioRef} preload="auto">
        <source src={alarmSound} type="audio/wav" />
        Your browser does not support the audio element.
      </audio>

      <h1 className="text-3xl font-bold text-center mb-8">Multi Timer App</h1>
      
      {/* Add New Timer Form */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 mb-8">
        <h2 className="text-xl font-semibold text-center mb-4">Create New Timer</h2>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-600 mb-2">Hours (0-23)</label>
            <input
              type="number"
              min="0"
              max="23"
              value={newTimerHours}
              onChange={(e) => setNewTimerHours(Math.max(0, Math.min(23, parseInt(e.target.value) || 0)))}
              className="w-full p-3 border rounded-lg text-center text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0"
            />
          </div>
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-600 mb-2">Minutes (0-59)</label>
            <input
              type="number"
              min="0"
              max="59"
              value={newTimerMinutes}
              onChange={(e) => setNewTimerMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
              className="w-full p-3 border rounded-lg text-center text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="5"
            />
          </div>
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-600 mb-2">Seconds (0-59)</label>
            <input
              type="number"
              min="0"
              max="59"
              value={newTimerSeconds}
              onChange={(e) => setNewTimerSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
              className="w-full p-3 border rounded-lg text-center text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0"
            />
          </div>
        </div>
        
        {/* Quick preset buttons */}
        <div className="flex justify-center gap-2 mb-4">
          <button
            onClick={() => { setNewTimerHours(0); setNewTimerMinutes(1); setNewTimerSeconds(0); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm"
          >
            1 min
          </button>
          <button
            onClick={() => { setNewTimerHours(0); setNewTimerMinutes(5); setNewTimerSeconds(0); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm"
          >
            5 min
          </button>
          <button
            onClick={() => { setNewTimerHours(0); setNewTimerMinutes(10); setNewTimerSeconds(0); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm"
          >
            10 min
          </button>
          <button
            onClick={() => { setNewTimerHours(0); setNewTimerMinutes(30); setNewTimerSeconds(0); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm"
          >
            30 min
          </button>
          <button
            onClick={() => { setNewTimerHours(1); setNewTimerMinutes(0); setNewTimerSeconds(0); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm"
          >
            1 hour
          </button>
        </div>
        
        <div className="text-center">
          <button 
            onClick={addTimer} 
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200 hover:scale-105 transform"
          >
            Add Timer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {timers.map((t) => (
          <TimerCard
            key={t.id}
            timer={t}
            onDelete={() => deleteTimer(t.id)}
            onToggle={() => toggleTimer(t.id)}
            onReset={() => resetTimer(t.id)}
            onEdit={() => editTimer(t.id)}
            onUpdateTime={updateTime}
          />
        ))}
      </div>

      {/* 🔔 Alarm Notifications */}
      {activeAlarms.map((id) => (
        <div
          key={id}
          className="fixed bottom-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50 animate-bounce mb-4"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="font-bold">⏰ Timer #{id} completed!</span>
            <button
              onClick={() => stopAlarm(id)}
              className="bg-white text-red-600 px-3 py-1 rounded-lg font-semibold hover:bg-gray-100"
            >
              Dismiss
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TimerApp;
