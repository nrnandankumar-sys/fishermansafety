import { collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { db } from "./firebase-config.js";

async function loadWeather() {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=pulivendula&appid=00635e07f8b20b8f0d5335fc43245700&units=metric`
    );
    const data = await response.json();

    document.getElementById("location").innerHTML = "" + (data.name || "N/A");
    document.getElementById("temp").innerHTML = (data.main.temp || "N/A") + " °C";
    document.getElementById("weather").innerHTML = data.weather[0].description || "Cloudy";
    document.getElementById("wind").innerHTML = (data.wind.speed || "N/A") + " km/h";

    const status = document.getElementById("status");
    if (data.wind.speed > 15) {
      status.innerHTML = "UNSAFE";
      status.style.color = "red";
    } else {
      status.innerHTML = "SAFE";
      status.style.color = "lightgreen";
    }
  } catch (error) {
    console.error(error);
    document.getElementById("location").innerHTML = "Weather Data Failed";
    document.getElementById("temp").innerHTML = "--";
    document.getElementById("weather").innerHTML = "--";
    document.getElementById("wind").innerHTML = "--";
    document.getElementById("status").innerHTML = "--";
  }
}

loadWeather();

async function loadEmergencyStatus() {
  const statusText = document.getElementById("statusText");

  // Fixed: this used to do
  //   const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  //   ... currentUser.phone ...
  // with no null check. Since "currentUser" was never actually set by
  // login.js, this line crashed with
  // "TypeError: Cannot read properties of null (reading 'phone')"
  // on every load of main.html, which stopped the rest of the script running.
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    statusText.innerHTML = "No Emergency";
    return;
  }

  try {
    // Fixed: previously read from localStorage "alerts", which is never
    // updated by the admin (the admin dashboard updates status in Firestore's
    // "emergency_alerts" collection). Now this reads the real, current
    // status from the database instead of stale local data.
    const q = query(
      collection(db, "emergency_alerts"),
      where("phone", "==", currentUser.phone)
    );
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      statusText.innerHTML = "No Emergency";
      return;
    }

    // Pick the most recent alert for this user.
    let latest = null;
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      if (!latest || (data.time && data.time > latest.time)) {
        latest = data;
      }
    });

    statusText.innerHTML = latest.status || "No Emergency";
  } catch (error) {
    console.error(error);
    statusText.innerHTML = "No Emergency";
  }
}

loadEmergencyStatus();
