import { collection, getDocs, updateDoc, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { db } from "./firebase-config.js";
if (localStorage.getItem("admin") !== "true") {
    window.location.href = "admin_login.html";
}
const table = document.getElementById("table");

loadAlerts();

async function loadAlerts() {
    table.innerHTML = "";
    try {
        const snapshot = await getDocs(collection(db, "emergency_alerts"));
        snapshot.forEach((docSnap) => {
            const alert = docSnap.data();
            table.innerHTML += `
            <tr>
                <td>${alert.name}</td>
                <td>${alert.phone}</td>
                <td>${alert.location}</td>
                <td>${alert.latitude}</td>
                <td>${alert.longitude}</td>
                <td>${alert.time}</td>
                <td>
                    <select onchange="changeStatus('${docSnap.id}',this.value)">
                        <option value="Emergency Requested" ${alert.status=="Emergency Requested"?"selected":""}>
                        Emergency Requested
                        </option>
                        <option value="Under Review" ${alert.status=="Under Review"?"selected":""}>
                        Under Review
                        </option>
                        <option value="Rescue in Progress" ${alert.status=="Rescue in Progress"?"selected":""}>
                        Rescue in Progress
                        </option>
                        <option value="Safe to Return" ${alert.status=="Safe to Return"?"selected":""}>
                        Safe to Return
                        </option>
                        <option value="Resolved" ${alert.status=="Resolved"?"selected":""}>
                        Resolved
                        </option>
                    </select>
                </td>
                <td>
                    <button class="delete-btn"
                    onclick="deleteAlert('${docSnap.id}')">
                    Delete
                    </button>
                </td>
            </tr>
            `;
        });
    }
    catch(error){
        console.log(error);
        alert("Unable to fetch emergency alerts.");
    }
}

window.changeStatus = async function(id, status) {
    try{
        await updateDoc(doc(db,"emergency_alerts",id),{
            status:status
        });
        alert("Status Updated Successfully");
        loadAlerts();
    }
    catch(error){
        console.log(error);
    }
}

window.deleteAlert = async function(id){
    if(confirm("Are you sure you want to delete this alert?")){
        try{
            await deleteDoc(doc(db,"emergency_alerts",id));
            alert("Alert Deleted Successfully");
            loadAlerts();
        }
        catch(error){
            console.log(error);
        }
    }
}

window.logout=function(){
    localStorage.removeItem("admin");
    window.location.href="admin_login.html";
}