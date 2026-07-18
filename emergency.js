function sendNotification(){

    const title =
    document.getElementById("title").value;

    const message =
    document.getElementById("message").value;


    // Empty Check

    if(title==="" || message===""){

        alert("Please Enter Alert Details");

        return;

    }


    // Live Preview

    document.getElementById("previewTitle")
    .innerHTML = title;

    document.getElementById("previewMessage")
    .innerHTML = message;


    // Add Broadcast History

    const history =
    document.getElementById("historyList");

    const li =
    document.createElement("li");

    li.innerHTML =
    "🚨 " + title + " - " + message;

    history.prepend(li);


    // Browser Notification

    if(Notification.permission === "granted"){

        new Notification(title,{

            body:message

        });

    }

    else{

        Notification.requestPermission()
        .then(permission=>{

            if(permission==="granted"){

                new Notification(title,{

                    body:message

                });

            }

        });

    }


    // Success Alert

    alert("Emergency Broadcast Sent Successfully");


    // Clear Inputs

    document.getElementById("title").value = "";

    document.getElementById("message").value = "";

}