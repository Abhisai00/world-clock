import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(timezone);

const DefaultTimeSection = ({ userLocation }) => {
  const [localTime, setLocalTime] = useState({ time: "", day: "" });

  useEffect(() => {
    if (!userLocation) return;
    const updateLocalTime = () => {
      const now = dayjs().tz(userLocation.tz || "Asia/Kolkata");
      setLocalTime({
        time: now.format("hh:mm A"),
        day: now.format("dddd"),
      });
    };
    updateLocalTime();
    const interval = setInterval(updateLocalTime, 1000);
    return () => clearInterval(interval);
  }, [userLocation]);

  return (
    <div style={{ margin: "2rem auto", textAlign: "center", fontSize: "1.2rem" }}>
      <strong>
        {userLocation.country} | {userLocation.city} | {localTime.time} | {localTime.day}
      </strong>
    </div>
  );
};

export default DefaultTimeSection;