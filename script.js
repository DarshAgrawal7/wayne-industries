const buttons = document.querySelectorAll(".main");

buttons.forEach(btn => {
    btn.addEventListener("click", function () {

        const text = btn.innerText;

        document.getElementById("batmanlogo").style.display = "none";

        if (text === "Missions") {
            showMissions();
        }

        if (text === "Contacts") {
            showContacts();
        }

        if (text === "Equipment") {
            showEquipment();
        }

        if (text === "City Map") {
            showMap();
        }

    });
});

function showMissions() {
    document.getElementById("panel").innerHTML = `
        <div class="name">
            <label>
            <input type="checkbox" onchange="completeTask(this)">
            Patrol Gotham
            </label>
        </div>

        <div class="name">
            <label>
            <input type="checkbox" onchange="completeTask(this)">
            Defeating the Joker
            </label>
        </div>

        <div class="name">
            <label>
            <input type="checkbox" onchange="completeTask(this)">
            Secure Batcave
            </label>
        </div>

        <div class="name">
            <label>
            <input type="checkbox" onchange="completeTask(this)">
            Track escaped Arkham Asylum inmates
            </label>
        </div>
    `;
}

function completeTask(checkbox) {
    const task = checkbox.parentElement;

    task.classList.add("done");

    setTimeout(() => {
        task.classList.add("fade");

        setTimeout(() => {
            task.remove();
        }, 300);

    }, 200);
}

function showContacts() {
    document.getElementById("panel").innerHTML = `
        <div class="name" onclick="openChat('Rachel Dawes')"><label>RACHEL Dawes</label></div>
        <div class="name" onclick="openChat('Commissioner Gordon')"><label>Commissioner GORDON</label></div>
        <div class="name" onclick="openChat('Lucius Fox')"><label>Lucius FOX</label></div>
        <div class="name" onclick="openChat('Alfred Pennyworth')"><label>ALFRED Pennyworth</label></div>
    `;
}

let currentContact = "";

function openChat(name) {
    currentContact = name;

    document.getElementById("chat").innerHTML = `
        <div class="chat-header">
            <h2>${name}</h2>
            <button class="x1" onclick="closeChat()">×</button>
        </div>

        <div id="messages"></div>

        <div class="chat-input">
            <input id="msgInput" type="text" placeholder="Type message..." onkeydown="handleEnter(event)">
            <button onclick="sendMessage()">Send</button>
        </div>
    `;
}

function closeChat() {
    document.getElementById("chat").innerHTML = "";
}

function handleEnter(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById("msgInput");
    const text = input.value;

    if (text === "") return;

    const messages = document.getElementById("messages");

    messages.innerHTML += `<p style="color:yellow">You: ${text}</p>`;

    messages.innerHTML += `<p style="color:gray">${currentContact}: Message received.</p>`;

    input.value = "";
}

function showEquipment() {
    document.getElementById("panel").innerHTML = `
        <div class="name" onclick="showEquipmentInfo('Batmobile')">
            <label>Batmobile</label>
        </div> 
        
        <div class="name" onclick="showEquipmentInfo('Batarang')">
            <label>Batarang</label>
        </div>

        <div class="name" onclick="showEquipmentInfo('Grapple Gun')">
            <label>Grapple Gun</label>
        </div>

        <div class="name" onclick="showEquipmentInfo('Bat Beacon')">
            <label>Bat Beacon</label>
        </div>
    `;
}

function showEquipmentInfo(item) {

    const equipment = {

        "Batmobile": {
            image: "batmobile.jpeg",
            description: "Heavy armored tactical vehicle used for high-speed pursuit and combat operations."
        },

        "Batarang": {
            image: "batarang.jpeg",
            description: "Standard throwing weapon used for combat, distraction and precision strikes."
        },

        "Grapple Gun": {
            image: "grapplegun.png",
            description: "Hi-tech pistols that fire small grapple hooks; used to pull objects or for rapid traversal across rooftops and vertical structures."
        },

        "Bat Beacon": {
            image: "batbeacon.png",
            description: "Ultrasonic transmitter which attracts bats."
        }
    };

    document.getElementById("chat").innerHTML = `
        <div class="file-box">
            <button class="x1" onclick="closeEquipment()">×</button>
            <h1>${item}</h1>
            <img src="${equipment[item].image}" class="equipment-image">
            <p>${equipment[item].description}</p>
        </div>
    `;
}

function closeEquipment() {
    document.getElementById("chat").innerHTML = "";
}

function showMap() {
    document.getElementById("panel").innerHTML = `
        <img src="Gothammap.png" style="width:400px; margin-top:30px; border-radius:10px;">
    `;
}
buttons.forEach(btn => {
    btn.addEventListener("click", function () {

        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const text = btn.innerText;
        document.getElementById("batmanlogo").style.display = "none";
        if (text === "Missions") showMissions();
        if (text === "Contacts") showContacts();
        if (text === "Equipment") showEquipment();
        if (text === "City Map") showMap();
    });
});