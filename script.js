// Sample profile data
const profiles = [
    {
        id: 1,
        name: "Sarah",
        age: 26,
        location: "New York",
        bio: "Love traveling and trying new restaurants 🍽️",
        emoji: "👩"
    },
    {
        id: 2,
        name: "Emma",
        age: 24,
        location: "Los Angeles",
        bio: "Yoga enthusiast and dog lover 🐕",
        emoji: "👩‍🦰"
    },
    {
        id: 3,
        name: "Jessica",
        age: 28,
        location: "Chicago",
        bio: "Artist and coffee addict ☕",
        emoji: "👩‍🎨"
    },
    {
        id: 4,
        name: "Amanda",
        age: 25,
        location: "Boston",
        bio: "Bookworm and nature explorer 📚",
        emoji: "👩‍🔬"
    },
    {
        id: 5,
        name: "Nicole",
        age: 27,
        location: "Miami",
        bio: "Beach lover and fitness enthusiast 🏋️",
        emoji: "👩‍⚕️"
    },
    {
        id: 6,
        name: "Laura",
        age: 26,
        location: "Seattle",
        bio: "Tech developer and gamer 🎮",
        emoji: "👩‍💻"
    }
];

// Sample matches data
const matches = [
    {
        id: 101,
        name: "Alex",
        age: 28,
        location: "New York",
        compatibility: "92%",
        emoji: "👨"
    },
    {
        id: 102,
        name: "James",
        age: 27,
        location: "New York",
        compatibility: "88%",
        emoji: "👨‍💼"
    },
    {
        id: 103,
        name: "Michael",
        age: 29,
        location: "Brooklyn",
        compatibility: "85%",
        emoji: "👨‍🎤"
    }
];

// Conversations data (storing messages) - using string keys to match
const conversations = {
    "101": {
        name: "Alex",
        emoji: "👨",
        messages: [
            { sender: "Alex", text: "Hey! How are you?", time: "10:30 AM" },
            { sender: "You", text: "Hi Alex! I'm doing great, thanks!", time: "10:32 AM" },
            { sender: "Alex", text: "That's awesome! Would love to grab coffee sometime 😊", time: "10:35 AM" }
        ]
    },
    "102": {
        name: "James",
        emoji: "👨‍💼",
        messages: [
            { sender: "James", text: "Hey there!", time: "9:15 AM" },
            { sender: "You", text: "Hello James!", time: "9:20 AM" }
        ]
    },
    "103": {
        name: "Michael",
        emoji: "👨‍🎤",
        messages: [
            { sender: "Michael", text: "Love your profile! 💕", time: "Yesterday" }
        ]
    }
};

let currentChatId = null;

// Load profiles when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadProfiles();
    loadMatches();
    setupFormSubmission();
});

// Load and display profiles
function loadProfiles() {
    const profilesGrid = document.getElementById('profilesGrid');
    
    if (!profilesGrid) return;
    
    profiles.forEach(profile => {
        const profileCard = document.createElement('div');
        profileCard.className = 'profile-card';
        profileCard.innerHTML = `
            <div class="profile-image">${profile.emoji}</div>
            <div class="profile-info">
                <div class="profile-name">${profile.name}, ${profile.age}</div>
                <div class="profile-details">${profile.location}</div>
                <div class="profile-bio">${profile.bio}</div>
                <div class="profile-actions">
                    <button class="btn-skip" onclick="skipProfile(${profile.id})">Skip</button>
                    <button class="btn-like" onclick="likeProfile(${profile.id})">❤️ Like</button>
                </div>
            </div>
        `;
        profilesGrid.appendChild(profileCard);
    });
}

// Load and display matches
function loadMatches() {
    const matchesList = document.getElementById('matchesList');
    
    if (!matchesList) return;
    
    matches.forEach(match => {
        const matchCard = document.createElement('div');
        matchCard.className = 'match-card';
        matchCard.innerHTML = `
            <div class="match-avatar">${match.emoji}</div>
            <div class="match-details">
                <h3>${match.name}, ${match.age}</h3>
                <p>${match.location}</p>
                <p class="match-compatibility">Compatibility: ${match.compatibility}</p>
            </div>
            <button class="match-message-btn" onclick="openMessagesSection(); setTimeout(() => openChat('${match.id}', '${match.name}'), 100)">💬 Message</button>
        `;
        matchesList.appendChild(matchCard);
    });
}

// Open messages modal
function openMessagesSection() {
    const modal = document.getElementById('messagesModal');
    if (modal) {
        modal.style.display = 'flex';
        loadConversations();
    }
}

// Close messages modal
function closeMessages() {
    const modal = document.getElementById('messagesModal');
    if (modal) {
        modal.style.display = 'none';
    }
    currentChatId = null;
}

// Load and display all conversations
function loadConversations() {
    const conversationsList = document.getElementById('conversationsList');
    if (!conversationsList) return;
    
    conversationsList.innerHTML = '';
    
    Object.keys(conversations).forEach(id => {
        const conv = conversations[id];
        const lastMessage = conv.messages[conv.messages.length - 1];
        
        const convItem = document.createElement('div');
        convItem.className = 'conversation-item';
        convItem.onclick = () => openChat(id, conv.name);
        convItem.innerHTML = `
            <div class="conversation-avatar">${conv.emoji}</div>
            <div class="conversation-info">
                <div class="conversation-name">${conv.name}</div>
                <div class="conversation-preview">${lastMessage.text}</div>
                <div class="conversation-time">${lastMessage.time}</div>
            </div>
        `;
        conversationsList.appendChild(convItem);
    });
}

// Open chat window
function openChat(matchId, matchName) {
    currentChatId = matchId;
    const chatWindow = document.getElementById('chatWindow');
    const conversationsList = document.getElementById('conversationsList');
    const chatPartnerName = document.getElementById('chatPartnerName');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatWindow || !conversationsList) return;
    
    conversationsList.style.display = 'none';
    chatWindow.style.display = 'flex';
    if (chatPartnerName) chatPartnerName.textContent = matchName;
    
    // Load messages
    if (chatMessages) {
        chatMessages.innerHTML = '';
        const conv = conversations[matchId];
        
        if (conv && conv.messages) {
            conv.messages.forEach(msg => {
                const messageEl = document.createElement('div');
                messageEl.className = `message ${msg.sender === 'You' ? 'sent' : 'received'}`;
                messageEl.innerHTML = `
                    <div class="message-content">${msg.text}</div>
                    <div class="message-time">${msg.time}</div>
                `;
                chatMessages.appendChild(messageEl);
            });
        }
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Go back to conversations list
function backToConversations() {
    const chatWindow = document.getElementById('chatWindow');
    const conversationsList = document.getElementById('conversationsList');
    
    if (chatWindow && conversationsList) {
        chatWindow.style.display = 'none';
        conversationsList.style.display = 'block';
    }
    currentChatId = null;
}

// Send a message
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!messageInput || !chatMessages) return;
    
    const messageText = messageInput.value.trim();
    
    if (!messageText || !currentChatId) return;
    
    // Add message to conversation
    const conv = conversations[currentChatId];
    if (!conv) return;
    
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    conv.messages.push({
        sender: 'You',
        text: messageText,
        time: time
    });
    
    // Display message
    const messageEl = document.createElement('div');
    messageEl.className = 'message sent';
    messageEl.innerHTML = `
        <div class="message-content">${messageText}</div>
        <div class="message-time">${time}</div>
    `;
    chatMessages.appendChild(messageEl);
    
    // Clear input
    messageInput.value = '';
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simulate reply after 2 seconds
    setTimeout(() => {
        const replyEl = document.createElement('div');
        replyEl.className = 'message received';
        const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        replyEl.innerHTML = `
            <div class="message-content">That sounds great! 😊</div>
            <div class="message-time">${replyTime}</div>
        `;
        chatMessages.appendChild(replyEl);
        conv.messages.push({
            sender: conv.name,
            text: "That sounds great! 😊",
            time: replyTime
        });
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 2000);
}

// Like a profile
function likeProfile(profileId) {
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
        alert(`You liked ${profile.name}! 💕`);
    }
}

// Skip a profile
function skipProfile(profileId) {
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
        alert(`Skipped ${profile.name}`);
    }
}

// Handle sign up form submission
function setupFormSubmission() {
    const form = document.getElementById('signupForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Profile created successfully! Welcome to LoveMatch! 💕');
            form.reset();
        });
    }
}

// Smooth scroll function
function scrollTo(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Allow Enter key to send messages
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.id === 'messageInput') {
        e.preventDefault();
        sendMessage();
    }
});
