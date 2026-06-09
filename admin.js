
const users = [

{
    name:"Aarav Shah",
    role:"Student",
    device:"Computer #12",
    room:"Lab A",
    status:"Online"
},

{
    name:"Sophia Fernandes",
    role:"Admin",
    device:"Office PC",
    room:"Admin Office",
    status:"Busy"
},

{
    name:"Ryan Dsouza",
    role:"Student",
    device:"Smart Board",
    room:"Classroom 204",
    status:"Online"
},

{
    name:"Meera Patil",
    role:"Staff",
    device:"Computer #08",
    room:"Library",
    status:"Online"
},

{
    name:"David Thomas",
    role:"Student",
    device:"Computer #15",
    room:"Lab B",
    status:"Offline"
}

];

const table = document.getElementById("userTable");

users.forEach(user=>{

    let statusClass = "online";

    if(user.status === "Busy"){
        statusClass = "busy";
    }

    if(user.status === "Offline"){
        statusClass = "offline";
    }

    table.innerHTML += `

    <tr>

        <td>
            <div class="user">
                <div class="avatar">
                    ${user.name.charAt(0)}
                </div>

                <div>
                    <strong>${user.name}</strong>
                </div>
            </div>
        </td>

        <td>${user.role}</td>

        <td>${user.device}</td>

        <td>${user.room}</td>

        <td>
            <span class="status ${statusClass}">
                ${user.status}
            </span>
        </td>

    </tr>

    `;

});

/* LIVE UPDATE */

function liveStats(){

    document.getElementById("students").innerText =
    140 + Math.floor(Math.random()*15);

    document.getElementById("computers").innerText =
    90 + Math.floor(Math.random()*10);

    document.getElementById("boards").innerText =
    15 + Math.floor(Math.random()*5);

}

setInterval(liveStats,3000);

