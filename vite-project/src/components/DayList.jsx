import React from "react";
import VerseCard from "./VerseCard";

function DayList({ week, completedDays, handleToggleDay }) {
  return (
    <div className="day-list">
      {week.days.map((day) => (
        <VerseCard
          key={day.id}
          day={day}
          weekId={week.id}
          checked={completedDays[`${week.id}-${day.id}`]}
          onToggle={handleToggleDay}
        />
      ))}
    </div>
  );
}

export default DayList;
