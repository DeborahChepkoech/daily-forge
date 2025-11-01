import React from "react";

function WeekList({ devotions, selectedWeek, setSelectedWeek }) {
  return (
    <div className="week-list">
      {devotions.map((week) => (
        <button
          key={week.id}
          className={selectedWeek.id === week.id ? "active" : ""}
          onClick={() => setSelectedWeek(week)}
        >
          Week {week.id}: {week.topic}
        </button>
      ))}
    </div>
  );
}

export default WeekList;
