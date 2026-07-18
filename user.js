import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { db } from "./firebase-config.js";

// Fixed: this used to read localStorage "currentUser", which login.js
// never set (it only set user_name/user_phone/etc), so `user` was always
// null and every visit to main.html bounced straight back to login.html.
// login.js now sets "currentUser", so this works correctly.
const user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
  window.location.href = "login.html";
}

document.getElementById("welcome").innerHTML = "Welcome " + user.name;

navigator.geolocation.getCurrentPosition(async (position) => {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
  const response = await fetch(url);
  const data = await response.json();

  const location =
    data.address.village || data.address.town || data.address.city || "Unknown";

  user.latitude = lat;
  user.longitude = lon;
  user.location = location;

  localStorage.setItem("currentUser", JSON.stringify(user));
});

document.getElementById("sos").onclick = async function () {
  const statusText = document.getElementById("statusText");

  try {
    // Fixed: this previously only pushed the alert into localStorage,
    // which is private to one browser. The admin dashboard reads from the
    // Firestore "emergency_alerts" collection, so admins never saw any SOS
    // sent this way. Now it's written to the real database.
    await addDoc(collection(db, "emergency_alerts"), {
      name: user.name,
      phone: user.phone,
      location: user.location || "Unknown",
      latitude: user.latitude || null,
      longitude: user.longitude || null,
      time: new Date().toLocaleString(),
      status: "Emergency Requested"
    });

    alert("Emergency Alert Sent");
    statusText.innerHTML = "Emergency Alert Sent";
  } catch (error) {
    console.error(error);
    alert("Unable to send Emergency Alert. Please try again.");
  }
};
