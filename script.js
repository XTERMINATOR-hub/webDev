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

// Load profiles when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadProfiles();
    loadMatches();
    setupFormSubmission();
});

// Load and display profiles
function loadProfiles() {
    const profilesGrid = document.getElementById('profilesGrid');
    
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
            <button class="match-message-btn" onclick="sendMessage(${match.id})">Send Message</button>
        `;
        matchesList.appendChild(matchCard);
    });
}

// Like a profile
function likeProfile(profileId) {
    const profile = profiles.find(p => p.id === profileId);
    alert(`You liked ${profile.name}! 💕`);
    // In a real app, this would save to a database
}

// Skip a profile
function skipProfile(profileId) {
    const profile = profiles.find(p => p.id === profileId);
    alert(`Skipped ${profile.name}`);
    // In a real app, this would update the view
}

// Send message to a match
function sendMessage(matchId) {
    const match = matches.find(m => m.id === matchId);
    alert(`Opening chat with ${match.name}!`);
    // In a real app, this would open a messaging interface
}

// Handle sign up form submission
function setupFormSubmission() {
    const form = document.getElementById('signupForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Profile created successfully! Welcome to LoveMatch! 💕');
            form.reset();
            // In a real app, this would send data to a server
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
