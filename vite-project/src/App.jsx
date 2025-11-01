import React, { useState } from "react";
import WeekList from "./components/WeekList";
import DayList from "./components/DayList";
import Forum from "./components/Forum";
import { devotions } from "./data/devotions";
import "./App.css";

function App() {
  const [selectedWeek, setSelectedWeek] = useState(devotions[0]);
  const [completedDays, setCompletedDays] = useState(() => {
    const saved = localStorage.getItem("completedDays");
    return saved ? JSON.parse(saved) : {};
  });

  const handleToggleDay = (weekId, dayId) => {
    setCompletedDays(prev => {
      const newState = { ...prev };
      const key = `${weekId}-${dayId}`;
      newState[key] = !newState[key];
      localStorage.setItem("completedDays", JSON.stringify(newState));
      return newState;
    });
  };

  const progress = () => {
    const totalDays = selectedWeek.days.length;
    const done = selectedWeek.days.filter(day =>
      completedDays[`${selectedWeek.id}-${day.id}`]
    ).length;
    return Math.round((done / totalDays) * 100);
  };

  return (
    <div className="app">
      <h1>📖 Daily Forge — Devotional Companion</h1>

      <WeekList
        devotions={devotions}
        selectedWeek={selectedWeek}
        setSelectedWeek={setSelectedWeek}
      />

      <div className="week-header">
        <h2>{selectedWeek.topic}</h2>
        <p className="main-verse">“{selectedWeek.mainVerse.text}” — <i>{selectedWeek.mainVerse.ref}</i></p>
      </div>

      <div className="progress">
        <p>Progress: {progress()}%</p>
        <progress value={progress()} max="100"></progress>
      </div>

      <DayList
        week={selectedWeek}
        completedDays={completedDays}
        handleToggleDay={handleToggleDay}
      />

      <Forum selectedWeek={selectedWeek} />
    </div>
  );
}

export default App;
