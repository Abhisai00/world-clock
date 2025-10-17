import React, { useEffect, useState } from "react";
import TimeDisplayBar from "./components/TimeDisplayBar";
import CompareIcons from "./components/CompareIcons";
import DefaultTimeSection from "./components/DefaultTimeSection";
import AdSection from "./components/AdSection";

const fetchUserLocation = async () => {
  // Simple geo-IP lookup (replace with your backend endpoint for production)
  const res = await fetch("http://ip-api.com/json/");
  const data = await res.json();
  return {
    tz: data.timezone || "Asia/Kolkata",
    city: data.city || "Delhi",
    country: data.country || "India",
  };
};

function App() {
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    fetchUserLocation().then(setUserLocation);
  }, []);

  const handleCompare = (from, to) => {
    // Here you can call your backend to compare times
    alert(`Compare time between ${from} and ${to}`);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <TimeDisplayBar />
      <CompareIcons onCompare={handleCompare} />
      {userLocation && <DefaultTimeSection userLocation={userLocation} />}
      <div style={{ flex: 1 }} />
      <AdSection />
    </div>
  );
}

export default App;