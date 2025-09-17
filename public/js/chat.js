const socket = io();
const username = localStorage.getItem("username");
let currentChatUser = null;


socket.emit("register", username);


const contactsList = document.getElementById("contacts");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const chatHeader = document.getElementById("chatHeader");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("message");

// 🔎 البحث عن يوزر
searchBtn.addEventListener("click", async () => {
  const searchUser = searchInput.value.trim();
  if (!searchUser) return;

  try {
    const res = await fetch(`/chat-api/users/${searchUser}`); 
    if (!res.ok) {
      alert("User not found");
      return;
    }

    const user = await res.json();


    await fetch(`/chat-api/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentUser: username, contactUsername: user.username })
    });

    addContact(user.username);
    openChat(user.username);
    searchInput.value = "";
  } catch (err) {
    alert("Error searching user");
  }
});


function addContact(user) {
  if ([...contactsList.children].some(li => li.textContent === user)) return;

  const li = document.createElement("li");
  li.textContent = user;
  li.addEventListener("click", () => openChat(user));
  contactsList.appendChild(li);
}


function openChat(user) {
  currentChatUser = user;
  chatHeader.textContent = `Chat with ${user}`;
  chatBox.innerHTML = "";
}


sendBtn.addEventListener("click", () => {
  if (!currentChatUser) {
    alert("Select a user first");
    return;
  }

  const message = messageInput.value.trim();
  if (!message) return;

  socket.emit("private-message", { to: currentChatUser, message });
  addMessage(`You ➡️ ${currentChatUser}: ${message}`);
  messageInput.value = "";
});


socket.on("private-message", (data) => {
  if (data.from === currentChatUser) {
    addMessage(`${data.from} ➡️ You: ${data.message}`);
  } else {
    addContact(data.from);
    alert(`New message from ${data.from}`);
  }
});


function addMessage(msg) {
  const p = document.createElement("p");
  p.textContent = msg;
  chatBox.appendChild(p);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 🚪 Logout
document.getElementById("logout").addEventListener("click", () => {
  fetch("/logout")
    .then(res => res.json())
    .then((data) => {
      if (data.message === "Logout successful") {
        localStorage.removeItem("username");
        window.location.href = "/login";
      } else {
        alert(data.message);
      }
    })
    .catch(err => alert(err));
});
