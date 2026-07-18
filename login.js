import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { db } from "./firebase-config.js";

if (localStorage.getItem("isLoggedIn") === "true") {
  window.location.href = "main.html";
}

window.login = async function () {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (name === "" || phone === "") {
    alert("Enter Name and Phone Number");
    return;
  }

  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const geoResponse = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
        );
        const geoData = await geoResponse.json();

        const location =
          geoData.address.village ||
          geoData.address.town ||
          geoData.address.city ||
          geoData.address.county ||
          geoData.address.state ||
          "Unknown";

        const q = query(collection(db, "users"), where("phone", "==", phone));
        const snapshot = await getDocs(q);

        let userId;
        if (snapshot.empty) {
          const docRef = await addDoc(collection(db, "users"), {
            name: name,
            phone: phone,
            latitude: latitude,
            longitude: longitude,
            location: location,
            createdAt: serverTimestamp()
          });
          userId = docRef.id;
        } else {
          userId = snapshot.docs[0].id;
        }
        const currentUser = {
          id: userId,
          name: name,
          phone: phone,
          latitude: latitude,
          longitude: longitude,
          location: location
        };
        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        localStorage.setItem("user_id", userId);
        localStorage.setItem("user_name", name);
        localStorage.setItem("user_phone", phone);
        localStorage.setItem("isLoggedIn", "true");

        alert("Login Successful");
        window.location.href = "main.html";
      } catch (error) {
        console.error(error);
        alert(error.message);
      }
    },
    function (error) {
      alert("Please Enable Location");
    }
  );
};

document.getElementById("loginBtn").addEventListener("click", window.login);
