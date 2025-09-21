// Global state
let userData = {
    name: '',
    phone: '',
    level: 1,
    totalCarbonSaved: 0,
    currentWeekSaved: 0,
    weeklyGoal: 50,
    activities: [],
    badges: []
};

let chartInstance = null;
let selectedCategory = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('greenxUser');
    if (savedUser) {
        userData = JSON.parse(savedUser);
        showDashboard();
    } else {
        showLogin();
    }

    // Setup event listeners
    setupEventListeners();
});

function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Activity form
    const activityForm = document.getElementById('activityForm');
    if (activityForm) {
        activityForm.addEventListener('submit', handleActivitySubmit);
    }

    // Close modal when clicking outside
    const modal = document.getElementById('activityModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeActivityModal();
            }
        });
    }
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    userData.name = formData.get('name');
    userData.phone = formData.get('phone');
    userData.joinDate = new Date().toISOString();
    
    // Save to localStorage
    localStorage.setItem('greenxUser', JSON.stringify(userData));
    
    // Add loading animation
    const submitBtn = e.target.querySelector('.login-btn');
    submitBtn.innerHTML = '<span class="spinning">🔄</span> Logging In...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showDashboard();
    }, 1500);
}

function logout() {
    localStorage.removeItem('greenxUser');
    userData = {
        name: '',
        phone: '',
        level: 1,
        totalCarbonSaved: 0,
        currentWeekSaved: 0,
        weeklyGoal: 50,
        activities: [],
        badges: []
    };
    showLogin();
}

function showLogin() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('dashboardPage').classList.remove('active');
}

function showDashboard() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('dashboardPage').classList.add('active');
    
    // Update UI with user data
    updateDashboardUI();
    initializeChart();
    updateLeaderboard();
    updateSuggestions();
}

// UI Updates
function updateDashboardUI() {
    // Update header
    document.getElementById('userName').textContent = `Welcome, ${userData.name}!`;
    document.getElementById('userLevel').textContent = `Level ${userData.level}`;
    document.getElementById('weekSaved').textContent = `${userData.currentWeekSaved.toFixed(1)}kg`;
    document.getElementById('totalSaved').textContent = `${userData.totalCarbonSaved.toFixed(1)}kg`;
    
    // Update progress
    const progressPercent = Math.min((userData.currentWeekSaved / userData.weeklyGoal) * 100, 100);
    document.getElementById('progressNumber').textContent = userData.currentWeekSaved.toFixed(1);
    document.getElementById('progressPercent').textContent = `${Math.round(progressPercent)}%`;
    
    // Update progress circle
    const circle = document.getElementById('progressCircle');
    const circumference = 2 * Math.PI * 50;
    const offset = circumference - (progressPercent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
    
    // Update profile
    document.getElementById('profileName').textContent = userData.name;
    document.getElementById('profileLevel').textContent = userData.level;
    document.getElementById('profileLevel2').textContent = `Level ${userData.level}`;
    document.getElementById('profileTotalSaved').textContent = `${userData.totalCarbonSaved.toFixed(1)} kg`;
    document.getElementById('profileBadges').textContent = `${userData.badges.length} badges`;
    document.getElementById('profileActivities').textContent = `${userData.activities.length} activities`;
    
    // Update recent activities
    updateRecentActivities();
    updateUserBadges();
}

function updateRecentActivities() {
    const container = document.getElementById('recentActivities');
    if (userData.activities.length === 0) {
        container.innerHTML = '<p>No activities logged yet. Start tracking your eco-friendly actions!</p>';
        return;
    }
    
    const recent = userData.activities.slice(-5).reverse();
    container.innerHTML = recent.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                ${activity.type === 'transport' ? '🚗' : 
                  activity.type === 'food' ? '🍽️' : '⚡'}
            </div>
            <div class="activity-details">
                <div class="activity-type">${activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}</div>
                <div class="activity-description">
                    ${activity.type === 'transport' ? `${activity.method} → ${activity.alternative}` :
                      activity.type === 'food' ? `${activity.choice} ${activity.meal}` :
                      activity.action}
                </div>
            </div>
            <div class="activity-impact">+${activity.carbonSaved.toFixed(1)}kg</div>
        </div>
    `).join('');
}

function updateUserBadges() {
    const container = document.getElementById('userBadges');
    if (userData.badges.length === 0) {
        container.innerHTML = '<div class="no-badges"><span>Complete activities to earn badges!</span></div>';
        return;
    }
    
    container.innerHTML = userData.badges.map(badge => `
        <div class="badge-item">
            <span class="badge-emoji">${badge.icon}</span>
            <span class="badge-name">${badge.name}</span>
        </div>
    `).join('');
}

// Tab Management
function showTab(tabName) {
    // Update nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // Initialize chart if dashboard tab
    if (tabName === 'dashboard') {
        setTimeout(initializeChart, 100);
    }
}

// Chart Management
function initializeChart() {
    const canvas = document.getElementById('carbonChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    // Sample data based on activities
    const data = getCarbonData();
    
    chartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.values,
                backgroundColor: ['#22c55e', '#f97316', '#3b82f6', '#8b5cf6'],
                borderColor: ['#16a34a', '#ea580c', '#2563eb', '#7c3aed'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#f8fafc',
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleColor: '#f8fafc',
                    bodyColor: '#f8fafc',
                    borderColor: 'rgba(34, 197, 94, 0.3)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed} kg CO₂`;
                        }
                    }
                }
            }
        }
    });
}

function getCarbonData() {
    const categories = userData.activities.reduce((acc, activity) => {
        const category = activity.type;
        if (!acc[category]) {
            acc[category] = 0;
        }
        acc[category] += activity.carbonSaved || 0;
        return acc;
    }, {});
    
    // Default data if no activities
    if (Object.keys(categories).length === 0) {
        return {
            labels: ['Transport', 'Food', 'Energy'],
            values: [0, 0, 0]
        };
    }
    
    return {
        labels: Object.keys(categories).map(key => key.charAt(0).toUpperCase() + key.slice(1)),
        values: Object.values(categories)
    };
}

// Activity Logging
function openActivityModal() {
    document.getElementById('activityModal').classList.add('active');
    document.getElementById('categorySelection').style.display = 'block';
    document.getElementById('activityForm').style.display = 'none';
    selectedCategory = null;
}

function closeActivityModal() {
    document.getElementById('activityModal').classList.remove('active');
    document.getElementById('categorySelection').style.display = 'block';
    document.getElementById('activityForm').style.display = 'none';
    selectedCategory = null;
}

function selectCategory(category) {
    selectedCategory = category;
    document.getElementById('categorySelection').style.display = 'none';
    document.getElementById('activityForm').style.display = 'block';
    
    // Generate form fields based on category
    generateFormFields(category);
}

function backToCategories() {
    document.getElementById('categorySelection').style.display = 'block';
    document.getElementById('activityForm').style.display = 'none';
    selectedCategory = null;
}

function generateFormFields(category) {
    const container = document.getElementById('formFields');
    let fields = '';
    
    switch (category) {
        case 'transport':
            fields = `
                <div class="form-group">
                    <label for="method">Transport Method</label>
                    <select name="method" required class="input">
                        <option value="">Select method</option>
                        <option value="car">Car</option>
                        <option value="bus">Bus</option>
                        <option value="motorcycle">Motorcycle</option>
                        <option value="cycling">Cycling</option>
                        <option value="walking">Walking</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="alternative">Alternative Used</label>
                    <select name="alternative" required class="input">
                        <option value="">Select alternative</option>
                        <option value="walking">Walking</option>
                        <option value="cycling">Cycling</option>
                        <option value="bus">Bus</option>
                        <option value="car">Car</option>
                        <option value="motorcycle">Motorcycle</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="distance">Distance (km)</label>
                    <input type="number" name="distance" step="0.1" min="0" required class="input" placeholder="Enter distance">
                </div>
            `;
            break;
        case 'food':
            fields = `
                <div class="form-group">
                    <label for="choice">Food Choice</label>
                    <select name="choice" required class="input">
                        <option value="">Select choice</option>
                        <option value="vegetarian">Vegetarian</option>
                        <option value="vegan">Vegan</option>
                        <option value="local">Local</option>
                        <option value="organic">Organic</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="meal">Meal Type</label>
                    <select name="meal" required class="input">
                        <option value="">Select meal</option>
                        <option value="breakfast">Breakfast</option>
                        <option value="lunch">Lunch</option>
                        <option value="dinner">Dinner</option>
                        <option value="snack">Snack</option>
                    </select>
                </div>
            `;
            break;
        case 'energy':
            fields = `
                <div class="form-group">
                    <label for="action">Energy Action</label>
                    <select name="action" required class="input">
                        <option value="">Select action</option>
                        <option value="led_bulbs">LED Bulbs</option>
                        <option value="unplugged">Unplugged Devices</option>
                        <option value="solar">Solar Power</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="duration">Duration (hours)</label>
                    <input type="number" name="duration" step="0.1" min="0" required class="input" placeholder="Enter duration">
                </div>
            `;
            break;
    }
    
    container.innerHTML = fields;
}

function handleActivitySubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Calculate carbon saved
    const activity = {
        type: selectedCategory,
        timestamp: new Date().toISOString(),
        carbonSaved: 0
    };
    
    // Add form data to activity
    for (let [key, value] of formData.entries()) {
        activity[key] = value;
    }
    
    // Calculate carbon savings
    activity.carbonSaved = calculateCarbonSaved(activity);
    
    // Add to user data
    userData.activities.push(activity);
    userData.currentWeekSaved += activity.carbonSaved;
    userData.totalCarbonSaved += activity.carbonSaved;
    
    // Check for level up
    const newLevel = Math.floor(userData.totalCarbonSaved / 100) + 1;
    if (newLevel > userData.level) {
        userData.level = newLevel;
        showCelebration();
    }
    
    // Check for new badges
    checkBadges();
    
    // Save to localStorage
    localStorage.setItem('greenxUser', JSON.stringify(userData));
    
    // Update UI
    updateDashboardUI();
    initializeChart();
    
    // Close modal
    closeActivityModal();
    
    // Show success message
    showToast('Activity logged successfully! 🌱');
}

function calculateCarbonSaved(activity) {
    const carbonFactors = {
        transport: {
            'walking': 0,
            'cycling': 0,
            'bus': 0.05,
            'car': 0.2,
            'motorcycle': 0.1
        },
        food: {
            'vegetarian': 0.5,
            'vegan': 1.0,
            'local': 0.3,
            'organic': 0.2
        },
        energy: {
            'led_bulbs': 0.1,
            'unplugged': 0.05,
            'solar': 0.3
        }
    };
    
    let saved = 0;
    if (activity.type === 'transport' && activity.alternative) {
        const original = carbonFactors.transport[activity.method] || 0;
        const alternative = carbonFactors.transport[activity.alternative] || 0;
        saved = Math.abs(original - alternative) * (parseFloat(activity.distance) || 1);
    } else if (activity.type === 'food') {
        saved = carbonFactors.food[activity.choice] || 0;
    } else if (activity.type === 'energy') {
        saved = (carbonFactors.energy[activity.action] || 0) * (parseFloat(activity.duration) || 1);
    }
    
    return Math.max(0, saved);
}

function checkBadges() {
    const currentBadgeIds = userData.badges.map(b => b.id);
    const newBadges = [];
    
    // Define badges
    const availableBadges = [
        { id: 'first_save', name: 'First Steps', icon: '🌱', condition: () => userData.totalCarbonSaved >= 1 },
        { id: 'eco_warrior', name: 'Eco Warrior', icon: '⚔️', condition: () => userData.totalCarbonSaved >= 10 },
        { id: 'carbon_crusher', name: 'Carbon Crusher', icon: '💪', condition: () => userData.totalCarbonSaved >= 50 },
        { id: 'green_commuter', name: 'Green Commuter', icon: '🚲', condition: () => userData.activities.filter(a => a.type === 'transport').length >= 5 },
        { id: 'eco_foodie', name: 'Eco Foodie', icon: '🥗', condition: () => userData.activities.filter(a => a.type === 'food').length >= 5 },
        { id: 'energy_saver', name: 'Energy Saver', icon: '⚡', condition: () => userData.activities.filter(a => a.type === 'energy').length >= 5 },
        { id: 'green_legend', name: 'Green Legend', icon: '👑', condition: () => userData.level >= 5 }
    ];
    
    availableBadges.forEach(badge => {
        if (!currentBadgeIds.includes(badge.id) && badge.condition()) {
            userData.badges.push({
                id: badge.id,
                name: badge.name,
                icon: badge.icon,
                earnedAt: new Date().toISOString()
            });
            newBadges.push(badge);
        }
    });
    
    if (newBadges.length > 0) {
        showBadgeNotification(newBadges);
    }
}

// Leaderboard
function updateLeaderboard() {
    const leaderboardData = [
        { name: 'Alex Chen', carbonSaved: 12.5, level: 8, badges: 15, avatar: '👨‍💻', rank: 1 },
        { name: 'Sarah Kim', carbonSaved: 11.2, level: 7, badges: 12, avatar: '👩‍🔬', rank: 2 },
        { name: 'Mike Johnson', carbonSaved: 10.8, level: 6, badges: 10, avatar: '👨‍🎓', rank: 3 },
        { name: userData.name, carbonSaved: userData.currentWeekSaved, level: userData.level, badges: userData.badges.length, avatar: '🌱', rank: 4, isCurrentUser: true },
        { name: 'Emma Davis', carbonSaved: 8.3, level: 5, badges: 8, avatar: '👩‍🎨', rank: 5 }
    ];
    
    // Sort by carbon saved
    leaderboardData.sort((a, b) => b.carbonSaved - a.carbonSaved);
    
    // Update ranks
    leaderboardData.forEach((item, index) => {
        item.rank = index + 1;
    });
    
    const container = document.getElementById('leaderboardList');
    container.innerHTML = leaderboardData.slice(0, 5).map(item => `
        <div class="leaderboard-item ${item.isCurrentUser ? 'current-user' : ''}">
            <div class="item-rank">
                ${item.rank === 1 ? '👑' : 
                  item.rank === 2 ? '🥈' : 
                  item.rank === 3 ? '🥉' : item.rank}
            </div>
            <div class="item-avatar">${item.avatar}</div>
            <div class="item-info">
                <div class="item-name">
                    ${item.name}
                    ${item.isCurrentUser ? '<span class="you-badge">You</span>' : ''}
                </div>
                <div class="item-details">
                    <span>Level ${item.level}</span>
                    <span>${item.badges} badges</span>
                </div>
            </div>
            <div class="item-score">
                <span class="score-value">${item.carbonSaved.toFixed(1)}kg</span>
                <span class="score-label">CO₂ saved</span>
            </div>
        </div>
    `).join('');
    
    // Update user rank
    const userRank = leaderboardData.findIndex(item => item.isCurrentUser) + 1;
    document.getElementById('userRank').textContent = `#${userRank}`;
}

// Suggestions
function updateSuggestions() {
    const suggestions = [
        {
            id: 1,
            category: 'transport',
            icon: '🚗',
            title: 'Switch to Public Transport',
            description: 'Take the bus instead of driving to campus. You could save up to 70% of your transport emissions!',
            impact: 'Save 2.1kg CO₂ per trip',
            difficulty: 'easy'
        },
        {
            id: 2,
            category: 'food',
            icon: '🍽️',
            title: 'Try Plant-Based Meals',
            description: 'Replace one meat-based meal per week with a vegetarian option. Small changes make big differences!',
            impact: 'Save 0.8kg CO₂ per meal',
            difficulty: 'easy'
        },
        {
            id: 3,
            category: 'energy',
            icon: '⚡',
            title: 'Switch to LED Bulbs',
            description: 'Replace incandescent bulbs with LED alternatives. They use 75% less energy and last 25x longer!',
            impact: 'Save 0.3kg CO₂ per bulb per month',
            difficulty: 'medium'
        },
        {
            id: 4,
            category: 'transport',
            icon: '🚲',
            title: 'Bike to Campus',
            description: 'If you live within 5km of campus, consider cycling. It\'s great exercise and completely emission-free!',
            impact: 'Save 1.5kg CO₂ per trip',
            difficulty: 'medium'
        }
    ];
    
    const container = document.getElementById('suggestionsList');
    container.innerHTML = suggestions.map(suggestion => `
        <div class="card suggestion-card">
            <div class="suggestion-header">
                <div class="suggestion-icon">${suggestion.icon}</div>
                <div class="suggestion-meta">
                    <div class="suggestion-category">
                        ${suggestion.category === 'transport' ? '🚗' : 
                          suggestion.category === 'food' ? '🍽️' : '⚡'}
                        ${suggestion.category}
                    </div>
                    <div class="suggestion-difficulty difficulty-${suggestion.difficulty}">
                        ${suggestion.difficulty}
                    </div>
                </div>
            </div>
            <div class="suggestion-content">
                <h3 class="suggestion-title">${suggestion.title}</h3>
                <p class="suggestion-description">${suggestion.description}</p>
                <div class="suggestion-impact">
                    <span>🌱</span>
                    <span>${suggestion.impact}</span>
                </div>
            </div>
            <div class="suggestion-actions">
                <button class="btn btn-primary complete-btn" onclick="completeSuggestion(${suggestion.id})">
                    <span>✅</span> Mark Complete
                </button>
            </div>
        </div>
    `).join('');
}

function completeSuggestion(id) {
    showToast('Great job! Keep up the eco-friendly habits! 🌱');
    // Add confetti effect
    createConfetti();
}

function refreshSuggestions() {
    const btn = event.target;
    btn.innerHTML = '<span class="spinning">🔄</span> Refreshing...';
    btn.disabled = true;
    
    setTimeout(() => {
        updateSuggestions();
        btn.innerHTML = '<span>🔄</span> Refresh Tips';
        btn.disabled = false;
        showToast('Suggestions refreshed! 💡');
    }, 1000);
}

// Animations and Effects
function showCelebration() {
    createConfetti();
    showCelebrationMessage();
}

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#22c55e', '#f97316', '#fbbf24', '#3b82f6', '#8b5cf6'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

function showCelebrationMessage() {
    const message = document.createElement('div');
    message.className = 'celebration-message';
    message.innerHTML = `
        <div class="celebration-emoji">🎉</div>
        <h3>Level Up!</h3>
        <p>Congratulations on reaching Level ${userData.level}!</p>
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 3000);
}

function showBadgeNotification(badges) {
    badges.forEach((badge, index) => {
        setTimeout(() => {
            showToast(`🏆 New Badge Earned: ${badge.name} ${badge.icon}`);
        }, index * 500);
    });
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(15, 23, 42, 0.95);
        color: #f8fafc;
        padding: 16px 24px;
        border-radius: 12px;
        border: 1px solid rgba(34, 197, 94, 0.3);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
        backdrop-filter: blur(10px);
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeIn 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

