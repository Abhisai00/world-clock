import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

const cities = [
  { country: "India", city: "Delhi", tz: "Asia/Kolkata" },
  { country: "USA", city: "New York", tz: "America/New_York" },
  { country: "UK", city: "London", tz: "Europe/London" },
];

const TimeDisplayBar = () => {
  const [times, setTimes] = useState([
    { time: "", day: "" },
    { time: "", day: "" },
    { time: "", day: "" },
  ]);

  useEffect(() => {
    const updateTimes = () => {
      setTimes(
        cities.map(({ tz }) => {
          const now = dayjs().tz(tz);
          return {
            time: now.format("hh:mm A"),
            day: now.format("dddd"),
          };
        })
      );
    };
    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f4f4f4",
        padding: "12px 24px",
        fontWeight: "bold",
        fontSize: "1.1rem",
      }}
    >
      <div style={{ flex: 1, textAlign: "left" }}>
        {cities[0].country} | {cities[0].city} | {times[0].time} | {times[0].day}
      </div>
      <div style={{ flex: 1, textAlign: "center" }}>
        {cities[1].country} | {cities[1].city} | {times[1].time} | {times[1].day}
      </div>
      <div style={{ flex: 1, textAlign: "right" }}>
        {cities[2].country} | {cities[2].city} | {times[2].time} | {times[2].day}
      </div>
    </div>
  );
};

export default TimeDisplayBar;