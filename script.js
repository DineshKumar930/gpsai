// ================= CONFIGURATION =================
const CONFIG = {
    typingSpeed: 20,
    aiResponseDelay: 600
};

// ================= BOT KNOWLEDGE BASE =================
const botKnowledge = {
    welcome: {
        title: "🤖 Welcome to GPS-Bot Assistant!",
        message: "Hello! I'm your AI assistant for Government Polytechnic Sahajnwa. I can help you with admissions, courses, fees, campus life, and more. How can I assist you today?",
        quickActions: ['admission', 'courses', 'fees', 'location']
    },
    
    admission: {
        title: "🎓 Admission Process 2024-25",
        message: `Admissions are through <strong>JEECUP 2024</strong> entrance exam.

📅 <strong>Important Dates:</strong>
• Application Start: March 2024
• Last Date: April 2024
• Exam Date: May 2024
• Counseling: June 2024

📋 <strong>Eligibility:</strong>
• 10th Pass with 45% marks
• Science & Mathematics compulsory
• Age Limit: 14-40 years

🎯 <strong>Process:</strong>
1. Apply for JEECUP
2. Take entrance exam
3. Online counseling
4. Document verification
5. Seat allotment
6. Fee payment`,
        quickActions: ['courses', 'fees', 'contact']
    },
    
    courses: {
        title: "📚 Diploma Programs (3 Years)",
        message: `We offer <strong>5 AICTE-approved diploma programs</strong>:

🎯 <strong>Computer Science & Engineering</strong>
• Duration: 3 Years (6 Semesters)
• Seats: 60
• Scope: Software Developer, Web Designer

⚙️ <strong>Mechanical Engineering</strong>
• Seats: 60
• Scope: Mechanical Designer, Production

⚡ <strong>Electrical Engineering</strong>
• Seats: 60
• Scope: Electrical Designer, Power Plants

🏗️ <strong>Civil Engineering</strong>
• Seats: 60
• Scope: Site Engineer, Civil Designer

🔌 <strong>Electronics Engineering</strong>
• Seats: 60
• Scope: Electronics Technician, IoT`,
        quickActions: ['admission', 'fees', 'placements']
    },
    
    fees: {
        title: "💰 Fee Structure & Scholarships",
        message: `📊 <strong>Annual Fees:</strong>

🎫 <strong>Tuition Fee:</strong>
• General/OBC: ₹8,500
• SC/ST: ₹6,500
• PH/EWS: ₹4,500

💰 <strong>Total Annual (Approx):</strong>
• General: ₹11,200
• SC/ST: ₹9,200

🎓 <strong>Scholarships:</strong>
• UP Government Scholarship
• Post-Matric Scholarship
• Merit-based Scholarships`,
        quickActions: ['admission', 'scholarships', 'payment']
    },
    
    location: {
        title: "📍 Campus Location",
        message: `🏛️ <strong>Government Polytechnic Sahajnwa</strong>
📌 Sahajnwa, Gorakhpur, Uttar Pradesh - 273209

🗺️ <strong>How to Reach:</strong>
• 40 km from Gorakhpur Railway Station
• 20 km from Gorakhpur Airport
• Well-connected by UPSRTC buses

🏫 <strong>Facilities:</strong>
• 10-acre green campus
• Digital Classrooms
• Advanced Labs
• Library & Sports
• Hostel & Medical`,
        quickActions: ['contact', 'hostel', 'facilities']
    },
    
    contact: {
        title: "📞 Contact Information",
        message: `📱 <strong>Helpline:</strong>
• Admission: +91-9876543210
• Principal: +91-9876543211
• Support: +91-9876543212

📧 <strong>Email:</strong>
• admission@gpsahajnwa.ac.in
• principal@gpsahajnwa.ac.in

🌐 <strong>Website:</strong>
• www.gpsahajnwa.ac.in

🏢 <strong>Office Hours:</strong>
• Mon-Fri: 9:00 AM - 5:00 PM
• Sat: 9:00 AM - 2:00 PM`,
        quickActions: ['location', 'admission', 'website']
    },
    
    hostel: {
        title: "🏠 Hostel Facilities",
        message: `🛏️ <strong>Features:</strong>
• Separate hostels for boys & girls
• 24/7 Security & CCTV
• Wi-Fi Enabled
• Study Rooms
• Gym & Laundry

🍽️ <strong>Mess:</strong>
• Hygienic vegetarian food
• Four-time meals

💰 <strong>Fees (Approx):</strong>
• Room: ₹15,000/year
• Mess: ₹30,000/year`,
        quickActions: ['fees', 'facilities', 'contact']
    },
    
    placements: {
        title: "💼 Placement & Training",
        message: `🎯 <strong>Statistics (2023):</strong>
• Placement Rate: 85%
• Highest Package: ₹6 LPA
• Average Package: ₹3 LPA

🏢 <strong>Top Recruiters:</strong>
• TCS, Wipro, L&T
• Infosys, Tech Mahindra
• Indian Railways

🛠️ <strong>Training:</strong>
• Soft Skills
• Technical Workshops
• Internships
• Mock Interviews`,
        quickActions: ['courses', 'admission', 'training']
    }
};

// ================= GLOBAL VARIABLES =================
let isVoiceActive = false;

// ================= DOM ELEMENTS =================
const elements = {
    desktop: {
        chatBody: document.getElementById('desktopChatBody'),
        input: document.getElementById('desktopInput'),
        sendBtn: document.getElementById('desktopSendBtn'),
        suggestions: document.getElementById('desktopSuggestions'),
        typingStatus: document.getElementById('desktopTypingStatus'),
        voiceIndicator: document.getElementById('desktopVoiceIndicator'),
        micIcon: document.getElementById('desktopMicIcon')
    },
    mobile: {
        chatBody: document.getElementById('mobileChatBody'),
        input: document.getElementById('mobileInput'),
        sendBtn: document.getElementById('mobileSendBtn'),
        suggestions: document.getElementById('mobileSuggestions'),
        typingStatus: document.getElementById('mobileTypingStatus'),
        voiceIndicator: document.getElementById('mobileVoiceIndicator'),
        micIcon: document.getElementById('mobileMicIcon')
    }
};

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Show welcome messages
    showWelcomeMessage('desktop');
    showWelcomeMessage('mobile');
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize particles
    initParticles();
    
    // Show welcome notification
    showNotification("Welcome to GPS-Bot Assistant! Ask me anything about the college.");
}

function showWelcomeMessage(version) {
    const welcome = botKnowledge.welcome;
    const chatBody = elements[version].chatBody;
    
    const welcomeHTML = `
        <div class="message bot-message animate__animated animate__fadeIn">
            <div class="welcome-icon">
                <i class="fas fa-robot"></i>
            </div>
            <strong>${welcome.title}</strong><br><br>
            ${welcome.message}
            <div class="quick-actions">
                ${welcome.quickActions.map(action => `
                    <button class="quick-btn" onclick="quickAction('${action}', '${version}')">
                        ${getActionIcon(action)} ${getActionText(action)}
                    </button>
                `).join('')}
            </div>
            <div class="message-time">${getCurrentTime()}</div>
        </div>
    `;
    
    chatBody.innerHTML = welcomeHTML;
    scrollToBottom(version);
}

function setupEventListeners() {
    // Desktop events
    elements.desktop.sendBtn.addEventListener('click', () => sendMessage('desktop'));
    elements.desktop.input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage('desktop');
    });
    
    // Mobile events
    elements.mobile.sendBtn.addEventListener('click', () => sendMessage('mobile'));
    elements.mobile.input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage('mobile');
    });
    
    // Info cards
    document.querySelectorAll('.info-card').forEach(card => {
        card.addEventListener('click', function() {
            const action = this.dataset.action;
            quickAction(action, 'desktop');
        });
    });
    
    // Voice buttons
    document.querySelectorAll('.input-icon-btn[title="Voice Input"], .mobile-input-icon').forEach(btn => {
        btn.addEventListener('click', function() {
            const version = this.closest('.desktop-container') ? 'desktop' : 'mobile';
            toggleVoiceInput(version);
        });
    });
    
    // Quick buttons (delegated)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('quick-btn')) {
            const action = e.target.getAttribute('onclick').match(/'([^']+)'/)[1];
            const version = e.target.closest('.desktop-container') ? 'desktop' : 'mobile';
            quickAction(action, version);
        }
    });
}

// ================= MESSAGE FUNCTIONS =================
function sendMessage(version) {
    const input = elements[version].input;
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addUserMessage(message, version);
    input.value = '';
    
    // Hide suggestions
    hideSuggestions(version);
    
    // Show typing indicator
    showTypingIndicator(version);
    
    // Process after delay
    setTimeout(() => {
        hideTypingIndicator(version);
        const response = getBotResponse(message);
        addBotMessage(response, version);
        showSuggestions(version);
    }, CONFIG.aiResponseDelay);
}

function addUserMessage(text, version) {
    const chatBody = elements[version].chatBody;
    const time = getCurrentTime();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message animate__animated animate__fadeInUp';
    messageDiv.innerHTML = `
        <div class="message-header">
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
            <strong>You</strong>
        </div>
        ${escapeHtml(text)}
        <div class="message-time">${time}</div>
    `;
    
    chatBody.appendChild(messageDiv);
    scrollToBottom(version);
    playSound('send');
}

function addBotMessage(response, version) {
    const chatBody = elements[version].chatBody;
    const time = getCurrentTime();
    
    let quickActionsHTML = '';
    if (response.quickActions && response.quickActions.length > 0) {
        quickActionsHTML = `
            <div class="quick-actions">
                ${response.quickActions.map(action => `
                    <button class="quick-btn" onclick="quickAction('${action}', '${version}')">
                        ${getActionIcon(action)} ${getActionText(action)}
                    </button>
                `).join('')}
            </div>
        `;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message animate__animated animate__fadeInUp';
    messageDiv.innerHTML = `
        <div class="message-header">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <strong>GPS Assistant</strong>
        </div>
        <strong>${response.title}</strong><br><br>
        ${response.message}
        ${quickActionsHTML}
        <div class="message-time">${time}</div>
    `;
    
    chatBody.appendChild(messageDiv);
    scrollToBottom(version);
    playSound('receive');
}

// ================= BOT RESPONSE LOGIC =================
function getBotResponse(userMessage) {
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        return {
            ...botKnowledge.welcome,
            title: "👋 Hello there!"
        };
    }
    else if (lowerMsg.includes('admission') || lowerMsg.includes('apply') || lowerMsg.includes('enroll')) {
        return botKnowledge.admission;
    }
    else if (lowerMsg.includes('course') || lowerMsg.includes('branch') || lowerMsg.includes('program')) {
        return botKnowledge.courses;
    }
    else if (lowerMsg.includes('fee') || lowerMsg.includes('cost') || lowerMsg.includes('tuition')) {
        return botKnowledge.fees;
    }
    else if (lowerMsg.includes('location') || lowerMsg.includes('address') || lowerMsg.includes('where')) {
        return botKnowledge.location;
    }
    else if (lowerMsg.includes('contact') || lowerMsg.includes('phone') || lowerMsg.includes('email')) {
        return botKnowledge.contact;
    }
    else if (lowerMsg.includes('hostel') || lowerMsg.includes('room') || lowerMsg.includes('stay')) {
        return botKnowledge.hostel;
    }
    else if (lowerMsg.includes('placement') || lowerMsg.includes('job') || lowerMsg.includes('career')) {
        return botKnowledge.placements;
    }
    else {
        return {
            title: "🤔 I'm here to help!",
            message: "I can help you with information about admissions, courses, fees, campus facilities, and more. Could you please ask a specific question?",
            quickActions: ['admission', 'courses', 'fees', 'contact']
        };
    }
}

// ================= QUICK ACTIONS =================
function quickAction(action, version = 'desktop') {
    const actionMap = {
        'admission': "Tell me about the admission process",
        'courses': "What courses are offered?",
        'fees': "What is the fee structure?",
        'location': "Where is the college located?",
        'contact': "What are the contact details?",
        'hostel': "Tell me about hostel facilities",
        'placements': "What are placement opportunities?",
        'scholarships': "What scholarships are available?",
        'facilities': "What campus facilities are there?"
    };
    
    elements[version].input.value = actionMap[action] || "Tell me more";
    sendMessage(version);
}

// ================= VOICE INPUT =================


function startVoiceInput(version) {
    isVoiceActive = true;
    const indicator = elements[version].voiceIndicator;
    const micIcon = elements[version].micIcon;
    
    // Show indicator
    if (indicator) {
        indicator.style.display = 'flex';
    }
    
    // Change mic icon
    if (micIcon) {
        micIcon.classList.add('fa-beat');
        micIcon.style.color = 'var(--danger)';
    }
    
    // Simulate voice recognition
    setTimeout(() => {
        const phrases = [
            "Tell me about admission process",
            "What courses are offered?",
            "Fee structure details",
            "Campus location information"
        ];
        
        const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
        elements[version].input.value = randomPhrase;
        stopVoiceInput(version);
        sendMessage(version);
    }, 2000);
}

function stopVoiceInput(version) {
    isVoiceActive = false;
    const indicator = elements[version].voiceIndicator;
    const micIcon = elements[version].micIcon;
    
    // Hide indicator
    if (indicator) {
        indicator.style.display = 'none';
    }
    
    // Reset mic icon
    if (micIcon) {
        micIcon.classList.remove('fa-beat');
        micIcon.style.color = '';
    }
}

// ================= UI HELPER FUNCTIONS =================
function showTypingIndicator(version) {
    const status = elements[version].typingStatus;
    if (status) {
        status.textContent = 'Typing...';
        status.style.color = 'var(--warning)';
    }
}

function hideTypingIndicator(version) {
    const status = elements[version].typingStatus;
    if (status) {
        status.textContent = 'Online • Ready to help';
        status.style.color = 'var(--success)';
    }
}

function showSuggestions(version) {
    const suggestions = elements[version].suggestions;
    if (suggestions) {
        suggestions.style.display = 'block';
    }
}

function hideSuggestions(version) {
    const suggestions = elements[version].suggestions;
    if (suggestions) {
        suggestions.style.display = 'none';
    }
}

function scrollToBottom(version) {
    const chatBody = elements[version].chatBody;
    chatBody.scrollTop = chatBody.scrollHeight;
}

function clearChat(version = 'desktop') {
    if (confirm('Are you sure you want to clear the chat?')) {
        elements[version].chatBody.innerHTML = '';
        showWelcomeMessage(version);
        showNotification('Chat cleared successfully!');
    }
}

// ================= UTILITY FUNCTIONS =================
function getCurrentTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

function getActionIcon(action) {
    const icons = {
        'admission': '🎓',
        'courses': '📚',
        'fees': '💰',
        'location': '📍',
        'contact': '📞',
        'hostel': '🏠',
        'placements': '💼',
        'scholarships': '🏆',
        'facilities': '🏫'
    };
    return icons[action] || '🔍';
}

function getActionText(action) {
    const texts = {
        'admission': 'Admission',
        'courses': 'Courses',
        'fees': 'Fees',
        'location': 'Location',
        'contact': 'Contact',
        'hostel': 'Hostel',
        'placements': 'Placements',
        'scholarships': 'Scholarships',
        'facilities': 'Facilities'
    };
    return texts[action] || action;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function playSound(type) {
    // Simple beep sound
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = type === 'send' ? 800 : 600;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        console.log('Audio not supported');
    }
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.querySelector('span').textContent = message;
        notification.style.display = 'flex';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }
}

function hideNotification() {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.style.display = 'none';
    }
}

// ================= PARTICLE EFFECTS =================
function initParticles() {
    if (window.particlesJS) {
        particlesJS("particles-js", {
            particles: {
                number: { value: 60, density: { enable: true, value_area: 800 } },
                color: { value: "#4361ee" },
                shape: { type: "circle" },
                opacity: { value: 0.3, random: true },
                size: { value: 2, random: true },
                line_linked: {
                    enable: true,
                    distance: 100,
                    color: "#4cc9f0",
                    opacity: 0.2,
                    width: 1
                },
                move: { enable: true, speed: 1 }
            }
        });
    }
}

// ================= PUBLIC FUNCTIONS =================
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.style.left = menu.style.left === '0px' ? '-300px' : '0px';
}

function openSettings() {
    document.getElementById('settingsModal').style.display = 'flex';
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function attachFile() {
    showNotification('File upload feature coming soon!');
}
function toggleVoiceInput() {
    showNotification('Voice search feature coming soon!');
}

function shareChat() {
    showNotification('Share feature coming soon!');
}

