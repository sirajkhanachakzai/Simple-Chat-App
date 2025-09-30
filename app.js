const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// Your personal info
const userProfile = {
  name: "Siraj",
  age: 22,
  occupation: "Web Developer",
  hobbies: ["reading", "Movies", "traveling"],
  location: "Quetta"
};

// Function to append messages
function appendMessage(message, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("chat-message", sender);
  msgDiv.textContent = message;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Bot response logic
function botResponse(userMessage) {
  const msg = userMessage.toLowerCase();

  if (msg.includes("name")) {
    return `My name is ${userProfile.name}.`;
  } else if (msg.includes("age")) {
    return `I am ${userProfile.age} years old.`;
  } else if (msg.includes("job") || msg.includes("occupation")) {
    return `I work as a ${userProfile.occupation}.`;
  } else if (msg.includes("hobby") || msg.includes("hobbies")) {
    return `My hobbies are: ${userProfile.hobbies.join(", ")}.`;
  } else if (msg.includes("location") || msg.includes("live")) {
    return `I live in ${userProfile.location}.`;
  } else if (msg.includes("hello") || msg.includes("hi")) {
    return `Hello! You can ask me about my name, age, occupation, hobbies, or location.`;
  } else {
    return `I can tell you about myself! Try asking about my name, age, job, hobbies, or location.`;
  }
}

// Send message function
function sendMessage() {
  const message = messageInput.value.trim();
  if (message === "") return;

  appendMessage(message, "user");
  messageInput.value = "";

  setTimeout(() => {
    const response = botResponse(message);
    appendMessage(response, "bot");
  }, 500);
}

// Event listeners
sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});
