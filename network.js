function updateDashboard(){

    fetch("/api")
    .then(res => res.json())
    .then(data => {

        document.getElementById("users").innerText =
        data.users;

        document.getElementById("download").innerText =
        data.download + " Mbps";

        document.getElementById("upload").innerText =
        data.upload + " Mbps";

    });

}

updateDashboard();
setInterval(updateDashboard, 2000);