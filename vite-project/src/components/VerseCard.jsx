import React, { useState } from "react";

function VerseCard({ day, weekId, checked, onToggle }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`verse-card ${checked ? "completed" : ""}`}>
      <div className="verse-header" onClick={() => setOpen(!open)}>
        <h4>Day {day.id}: <span className="verse-ref">{day.verse[0]}</span></h4>
        <button className="toggle-btn">{open ? "−" : "+"}</button>
      </div>

      {open && (
        <div className="verse-details">
          <p><strong>Main Reflection:</strong> {day.text}</p>
          <p><strong>Cross References:</strong></p>
          <ul>
            {day.verse.slice(1).map((ref, i) => (
              <li key={i}>{ref}</li>
            ))}
          </ul>
        </div>
      )}

      <label className="done-label">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onToggle(weekId, day.id)}
        /> Mark as done
      </label>
    </div>
  );
}

export default VerseCard;
