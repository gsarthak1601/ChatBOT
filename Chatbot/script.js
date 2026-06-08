function sendMessage() {

    let input = document.getElementById("userInput");
    let userText = input.value.toLowerCase();

    let chatbox = document.getElementById("chatbox");

    chatbox.innerHTML += `<div class="user-message">${input.value}</div>`;

    let response = "";

    if(userText.includes("cyber security")){
        response = "Cyber Security is the practice of protecting systems, networks, and data from cyber attacks.";
    }
    else if(userText.includes("phishing")){
        response = "Phishing is a cyber attack where attackers trick users into revealing sensitive information.";
    }
    else if(userText.includes("password")){
        response = "Use strong passwords with uppercase, lowercase, numbers, and special characters.";
    }
    else if(userText.includes("malware")){
        response = "Malware is malicious software designed to damage or gain unauthorized access to systems.";
    }
    else if(userText.includes("ransomware")){
        response = "Ransomware locks your files and demands payment to restore access.";
    }
    else if(userText.includes("vpn")){
        response = "VPN encrypts internet traffic and helps protect your online privacy.";
    }
    else if(userText.includes("2fa") || userText.includes("two factor")){
        response = "Two-Factor Authentication adds an extra layer of security to your account.";
    }
    else if(userText.includes("hello") || userText.includes("hi")){
        response = "Hello! How can I help you today?";
    }
    else if(userText.includes("bye")){
        response = "Goodbye! Stay safe online.";
    }
    else{
        response = "Sorry, I don't understand. Please ask cyber security related questions.";
    }

    setTimeout(() => {
        chatbox.innerHTML += `<div class="bot-message">${response}</div>`;
        chatbox.scrollTop = chatbox.scrollHeight;
    }, 500);

    input.value = "";
}