// Vytvoření Peer objektu (napojení na PeerJS server)
const peer = new Peer();

// Seznam všech aktivních spojení (více uživatelů v místnosti)
let connections = [];

// HTML prvky
const myIdSpan = document.getElementById("my-id");
const roomInput = document.getElementById("room-id");
const joinBtn = document.getElementById("join-btn");
const messagesDiv = document.getElementById("messages");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");

// Po vytvoření Peer ID
peer.on("open", id => {
    myIdSpan.textContent = id;
});

// Pokud se k tobě někdo připojí
peer.on("connection", conn => {
    connections.push(conn);
    setupConnection(conn);
});

// Připojení do místnosti (zadání cizího ID)
joinBtn.addEventListener("click", () => {
    const roomId = roomInput.value;
    if (!roomId) return;

    const conn = peer.connect(roomId);
    connections.push(conn);
    setupConnection(conn);
});

// Nastavení spojení
function setupConnection(conn) {
    conn.on("open", () => {
        addMessage("🟢 Připojeno k: " + conn.peer);
    });

    conn.on("data", data => {
        addMessage("👤 " + data);
    });
}

// Odeslání zprávy
sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    const message = messageInput.value;
    if (!message) return;

    addMessage("🧑 Já: " + message);

    // Odeslání všem připojeným
    connections.forEach(conn => {
        conn.send(message);
    });

    messageInput.value = "";
}

// Přidání zprávy do chatu
function addMessage(text) {
    const div = document.createElement("div");
    div.className = "message";
    div.textContent = text;
    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
