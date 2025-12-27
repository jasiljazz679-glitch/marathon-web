import React from "react";
import dayjs from "dayjs";
import "../../css/countdown.css";

const DayCard = () => {
  const date = dayjs("2026-02-02T08:45:00");

  return (
    <div className="day-card">
      <div className="day-number">
        {date.format("DD")}
      </div>

      <div className="day-month">
        {date.format("MMMM YYYY")}
      </div>

      <div className="day-time">
        {date.format("dddd · hh:mm A")}
      </div>
    </div>
  );
};

export default DayCard;


