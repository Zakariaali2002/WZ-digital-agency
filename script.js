// ==================== GOOGLE & FACEBOOK LOGIN ====================

function handleGoogleLogin() {
    // Simulate Google login - in production, you would use Google OAuth
    const status = document.getElementById('signinStatus') || document.getElementById('signupStatus');
    
    // Get user's Google email (simulated)
    const googleEmail = prompt("Please enter your Google email:");
    
    if (!googleEmail) {
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(googleEmail)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Check if user exists in database
    const usersDB = JSON.parse(localStorage.getItem('users_db'));
    let user = usersDB.find(u => u.email === googleEmail);
    
    if (!user) {
        // Create new user with Google email
        const name = googleEmail.split('@')[0];
        user = {
            id: Date.now(),
            name: name.charAt(0).toUpperCase() + name.slice(1),
            email: googleEmail,
            password: 'google_oauth',
            signupTime: new Date().toISOString(),
            status: 'active',
            loginType: 'google'
        };
        usersDB.push(user);
        localStorage.setItem('users_db', JSON.stringify(usersDB));
    }
    
    // Log the login
    const signinLogs = JSON.parse(localStorage.getItem('signin_logs'));
    signinLogs.push({
        userId: user.id,
        email: user.email,
        loginTime: new Date().toISOString(),
        loginType: 'google'
    });
    localStorage.setItem('signin_logs', JSON.stringify(signinLogs));
    
    // Create user data
    const userData = {
        id: user.id,
        email: googleEmail,
        loginTime: new Date().toISOString(),
        loginType: 'google'
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    
    closeSignInModal();
    displayUserData();
    alert('✅ Successfully signed in with Google!\n\nWelcome, ' + user.name + '!');
}

function handleFacebookLogin() {
    // Simulate Facebook login - in production, you would use Facebook OAuth
    const status = document.getElementById('signinStatus') || document.getElementById('signupStatus');
    
    // Get user's Facebook email (simulated)
    const facebookEmail = prompt("Please enter your Facebook email:");
    
    if (!facebookEmail) {
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(facebookEmail)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Check if user exists in database
    const usersDB = JSON.parse(localStorage.getItem('users_db'));
    let user = usersDB.find(u => u.email === facebookEmail);
    
    if (!user) {
        // Create new user with Facebook email
        const name = facebookEmail.split('@')[0];
        user = {
            id: Date.now(),
            name: name.charAt(0).toUpperCase() + name.slice(1),
            email: facebookEmail,
            password: 'facebook_oauth',
            signupTime: new Date().toISOString(),
            status: 'active',
            loginType: 'facebook'
        };
        usersDB.push(user);
        localStorage.setItem('users_db', JSON.stringify(usersDB));
    }
    
    // Log the login
    const signinLogs = JSON.parse(localStorage.getItem('signin_logs'));
    signinLogs.push({
        userId: user.id,
        email: user.email,
        loginTime: new Date().toISOString(),
        loginType: 'facebook'
    });
    localStorage.setItem('signin_logs', JSON.stringify(signinLogs));
    
    // Create user data
    const userData = {
        id: user.id,
        email: facebookEmail,
        loginTime: new Date().toISOString(),
        loginType: 'facebook'
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    
    closeSignInModal();
    displayUserData();
    alert('✅ Successfully signed in with Facebook!\n\nWelcome, ' + user.name + '!');
}

// ==================== DATABASE SIMULATION ====================
// This simulates a backend database using localStorage

// Initialize database collections if they don't exist
function initDatabase() {
    if (!localStorage.getItem('users_db')) {
        localStorage.setItem('users_db', JSON.stringify([]));
    }
    if (!localStorage.getItem('contacts_db')) {
        localStorage.setItem('contacts_db', JSON.stringify([]));
    }
    if (!localStorage.getItem('signin_logs')) {
        localStorage.setItem('signin_logs', JSON.stringify([]));
    }
}

// Call init on page load
initDatabase();

// ==================== ADMIN CREDENTIALS ====================
// Hardcoded admin credentials (you can change these)
const ADMIN_EMAIL = "zakriaali452@gmail.com";
const ADMIN_PASSWORD = "admin123";

// ==================== SIGN UP FUNCTIONALITY ====================

function handleSignUp(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const status = document.getElementById('signupStatus');
    
    // Name validation
    if (name.length < 2) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Name must be at least 2 characters long';
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Please enter a valid email address';
        return;
    }
    
    // Password validation
    if (password.length < 6) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Password must be at least 6 characters long';
        return;
    }
    
    // Confirm password validation
    if (password !== confirmPassword) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Passwords do not match';
        return;
    }
    
    // Get existing users from "database"
    const usersDB = JSON.parse(localStorage.getItem('users_db'));
    
    // Check if user already exists
    const userExists = usersDB.some(user => user.email === email);
    
    if (userExists) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ An account with this email already exists';
        return;
    }
    
    // Create new user record
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        signupTime: new Date().toISOString(),
        status: 'active'
    };
    
    // Save to "database"
    usersDB.push(newUser);
    localStorage.setItem('users_db', JSON.stringify(usersDB));
    
    // Log the signup
    console.log('=== NEW USER REGISTERED ===');
    console.log('Database updated! Total users:', usersDB.length);
    console.log('User data:', newUser);
    console.log('=========================');
    
    // Auto sign in after signup
    const userData = {
        email: email,
        password: password,
        loginTime: new Date().toISOString(),
        rememberMe: false,
        isNewUser: true
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    
    // Show success message
    status.className = 'signin-status success';
    status.textContent = '✅ Account created successfully! Signing you in...';
    
    // Close modal and show dashboard after 2 seconds
    setTimeout(() => {
        closeSignInModal();
        displayUserData();
        alert('🎉 Welcome to Zakaria Portfolio! Your account has been created successfully.\n\nYour data has been saved to our database!');
    }, 2000);
}

// ==================== SIGN IN FUNCTIONALITY ====================

function handleSignIn(event) {
    event.preventDefault();
    
    const email = document.getElementById('signinEmail').value.trim();
    const password = document.getElementById('signinPassword').value;
    const status = document.getElementById('signinStatus');
    const rememberMe = document.querySelector('.signin-remember input[type="checkbox"]').checked;
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Please enter a valid email address';
        return;
    }
    
    // Password validation
    if (password.length < 6) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Password must be at least 6 characters long';
        return;
    }
    
    // Check database for user
    const usersDB = JSON.parse(localStorage.getItem('users_db'));
    const user = usersDB.find(user => user.email === email && user.password === password);
    
    if (!user) {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Invalid email or password. Please check your credentials or sign up first.';
        return;
    }
    
    // Log signin to database
    const signinLogs = JSON.parse(localStorage.getItem('signin_logs'));
    signinLogs.push({
        userId: user.id,
        email: user.email,
        loginTime: new Date().toISOString()
    });
    localStorage.setItem('signin_logs', JSON.stringify(signinLogs));
    
    // Create user data object
    const userData = {
        id: user.id,
        email: email,
        password: password,
        loginTime: new Date().toISOString(),
        rememberMe: rememberMe
    };
    
    // Store user data
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    
    // Show success
    status.className = 'signin-status success';
    status.textContent = '✅ Sign in successful! Loading user data...';
    
    // Reset form and close modal after 2 seconds
    setTimeout(() => {
        closeSignInModal();
        displayUserData();
        alert('Welcome back! You have successfully signed in.');
    }, 2000);
}

// ==================== ADMIN LOGIN ====================

function showAdminLogin() {
    const adminPanel = document.createElement('div');
    adminPanel.id = 'adminLoginModal';
    adminPanel.className = 'signin-modal';
    
    adminPanel.innerHTML = `
        <div class="signin-modal-content" style="max-width: 400px;">
            <span class="signin-modal-close" onclick="closeAdminLogin()">&times;</span>
            <h2>🔧 Admin Login</h2>
            <p class="subtitle">Enter admin credentials to access database</p>
            
            <div id="adminLoginStatus" class="signin-status"></div>
            
            <form id="adminLoginForm" onsubmit="handleAdminLogin(event)">
                <div class="signin-form-group">
                    <label for="adminEmail">Admin Email</label>
                    <input type="email" id="adminEmail" placeholder="Enter admin email" required>
                </div>
                <div class="signin-form-group">
                    <label for="adminPassword">Admin Password</label>
                    <input type="password" id="adminPassword" placeholder="Enter admin password" required>
                </div>
                <button type="submit" class="signin-submit-btn">Login as Admin</button>
            </form>
            
            <p class="signin-footer">
                <a href="#" onclick="closeAdminLogin(); openSignInModal(); return false;">← Back to User Login</a>
            </p>
        </div>
    `;
    
    document.body.appendChild(adminPanel);
    adminPanel.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeAdminLogin() {
    const modal = document.getElementById('adminLoginModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

function handleAdminLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value;
    const status = document.getElementById('adminLoginStatus');
    
    // Check against hardcoded admin credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        status.className = 'signin-status success';
        status.textContent = '✅ Admin login successful!';
        
        setTimeout(() => {
            closeAdminLogin();
            showAdminPanel();
        }, 1000);
    } else {
        status.className = 'signin-status error';
        status.textContent = '⚠️ Invalid admin credentials!';
    }
}

// ==================== CONTACT FORM FUNCTIONALITY ====================

function handleContactForm(event) {
    event.preventDefault();
    
    const name = document.querySelector('#contact input[type="text"]')?.value.trim();
    const email = document.querySelector('#contact input[type="email"]')?.value.trim();
    const message = document.querySelector('#contact textarea')?.value.trim();
    
    // If fields are empty, try alternative selectors
    const contactForm = document.querySelector('#contact form');
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Get existing contacts from database
    const contactsDB = JSON.parse(localStorage.getItem('contacts_db'));
    
    // Create new contact record
    const newContact = {
        id: Date.now(),
        name: name || 'Anonymous',
        email: email || 'Not provided',
        message: message || 'No message',
        submissionTime: new Date().toISOString(),
        status: 'new'
    };
    
    // Save to database
    contactsDB.push(newContact);
    localStorage.setItem('contacts_db', JSON.stringify(contactsDB));
    
    console.log('=== NEW CONTACT SUBMISSION ===');
    console.log('Database updated! Total contacts:', contactsDB.length);
    console.log('Contact data:', newContact);
    console.log('================================');
    
    // Clear form
    if (contactForm) {
        contactForm.reset();
    }
    
    // Show success message
    alert('✅ Message sent successfully!\n\nThank you for contacting us. We will get back to you soon!');
}

// ==================== DISPLAY USER DATA ====================

function displayUserData() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (isLoggedIn === 'true' && userData) {
        const signInBtn = document.querySelector('.signin-btn');
        if (signInBtn) {
            const userName = userData.email.split('@')[0];
            signInBtn.textContent = '👤 ' + userName.charAt(0).toUpperCase() + userName.slice(1);
            signInBtn.onclick = function() {
                showUserDashboard();
            };
        }
        
        console.log('=== USER SIGNED IN ===');
        console.log('User ID:', userData.id || 'N/A');
        console.log('Email:', userData.email);
        console.log('Login Time:', new Date(userData.loginTime).toLocaleString());
        console.log('Remember Me:', userData.rememberMe ? 'Yes' : 'No');
        console.log('======================');
        
        showUserDashboard();
    }
}

// ==================== USER DASHBOARD ====================

function showUserDashboard() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (!userData) return;
    
    let dashboard = document.getElementById('userDashboard');
    
    if (!dashboard) {
        dashboard = document.createElement('div');
        dashboard.id = 'userDashboard';
        dashboard.className = 'user-dashboard';
        document.body.appendChild(dashboard);
    }
    
    const usersDB = JSON.parse(localStorage.getItem('users_db'));
    const contactsDB = JSON.parse(localStorage.getItem('contacts_db'));
    const signinLogs = JSON.parse(localStorage.getItem('signin_logs'));
    
    const loginTime = new Date(userData.loginTime).toLocaleString();
    const user = usersDB.find(u => u.email === userData.email);
    
    dashboard.innerHTML = `
        <div class="user-dashboard-content">
            <span class="dashboard-close" onclick="closeUserDashboard()">&times;</span>
            <h2>👤 User Dashboard</h2>
            
            <div class="dashboard-section">
                <h3>📊 Your Account Info</h3>
                <div class="user-info">
                    <p><strong>Name:</strong> ${user?.name || 'N/A'}</p>
                    <p><strong>Email:</strong> ${userData.email}</p>
                    <p><strong>Login Time:</strong> ${loginTime}</p>
                    <p><strong>Status:</strong> ✅ Active</p>
                </div>
            
            <div class="dashboard-section">
                <h3>💾 Database Records</h3>
                <div class="db-stats">
                    <div class="db-stat">
                        <span class="db-stat-number">${usersDB.length}</span>
                        <span class="db-stat-label">Total Users</span>
                    </div>
                    <div class="db-stat">
                        <span class="db-stat-number">${contactsDB.length}</span>
                        <span class="db-stat-label">Contact Messages</span>
                    </div>
                    <div class="db-stat">
                        <span class="db-stat-number">${signinLogs.length}</span>
                        <span class="db-stat-label">Login Records</span>
                    </div>
            </div>
            
            <button class="logout-btn" onclick="handleLogout()">Sign Out</button>
        </div>
    `;
    
    dashboard.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeUserDashboard() {
    const dashboard = document.getElementById('userDashboard');
    if (dashboard) {
        dashboard.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function handleLogout() {
    localStorage.removeItem('userData');
    localStorage.removeItem('isLoggedIn');
    
    const signInBtn = document.querySelector('.signin-btn');
    if (signInBtn) {
        signInBtn.textContent = 'Sign In';
        signInBtn.onclick = function() {
            openSignInModal();
        };
    }
    
    closeUserDashboard();
    alert('You have been signed out successfully.');
}

// ==================== ADMIN PANEL ====================

function showAdminPanel() {
    // Close any existing admin panel
    const existingPanel = document.getElementById('adminPanel');
    if (existingPanel) {
        existingPanel.remove();
    }
    
    const adminPanel = document.createElement('div');
    adminPanel.id = 'adminPanel';
    adminPanel.className = 'admin-panel';
    
    const usersDB = JSON.parse(localStorage.getItem('users_db'));
    const contactsDB = JSON.parse(localStorage.getItem('contacts_db'));
    const signinLogs = JSON.parse(localStorage.getItem('signin_logs'));
    
    adminPanel.innerHTML = `
        <div class="admin-content">
            <span class="admin-close" onclick="closeAdminPanel()">&times;</span>
            <h2>🔧 Admin Panel - Database Manager</h2>
            
            <div class="admin-stats">
                <div class="admin-stat-card">
                    <span class="admin-stat-icon">👥</span>
                    <span class="admin-stat-number">${usersDB.length}</span>
                    <span class="admin-stat-label">Total Users</span>
                </div>
                <div class="admin-stat-card">
                    <span class="admin-stat-icon">📬</span>
                    <span class="admin-stat-number">${contactsDB.length}</span>
                    <span class="admin-stat-label">Contact Messages</span>
                </div>
                <div class="admin-stat-card">
                    <span class="admin-stat-icon">🔐</span>
                    <span class="admin-stat-number">${signinLogs.length}</span>
                    <span class="admin-stat-label">Login Records</span>
                </div>
            
            <div class="admin-section">
                <h3>👥 User Database</h3>
                <button class="export-btn" onclick="exportUsersData()">📥 Export Users</button>
                <div class="admin-table-container">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Password</th>
                                <th>Signup Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${usersDB.length > 0 ? usersDB.map(u => `
                                <tr>
                                    <td>${u.id}</td>
                                    <td>${u.name}</td>
                                    <td>${u.email}</td>
                                    <td>${u.password}</td>
                                    <td>${new Date(u.signupTime).toLocaleString()}</td>
                                    <td><span class="status-active">${u.status}</span></td>
                                </tr>
                            `).join('') : '<tr><td colspan="6" style="text-align:center;">No users registered yet</td></tr>'}
                        </tbody>
                    </table>
                </div>
            
            <div class="admin-section">
                <h3>📬 Contact Messages Database</h3>
                <button class="export-btn" onclick="exportContactsData()">📥 Export Contacts</button>
                <div class="admin-table-container">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Message</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${contactsDB.length > 0 ? contactsDB.map(c => `
                                <tr>
                                    <td>${c.id}</td>
                                    <td>${c.name}</td>
                                    <td>${c.email}</td>
                                    <td>${c.message.substring(0, 50)}${c.message.length > 50 ? '...' : ''}</td>
                                    <td>${new Date(c.submissionTime).toLocaleString()}</td>
                                    <td><span class="status-new">${c.status}</span></td>
                                </tr>
                            `).join('') : '<tr><td colspan="6" style="text-align:center;">No contact messages yet</td></tr>'}
                        </tbody>
                    </table>
                </div>
            
            <div class="admin-section">
                <h3>🔐 Login History</h3>
                <div class="admin-table-container">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>User ID</th>
                                <th>Email</th>
                                <th>Login Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${signinLogs.length > 0 ? signinLogs.map(l => `
                                <tr>
                                    <td>${l.userId}</td>
                                    <td>${l.email}</td>
                                    <td>${new Date(l.loginTime).toLocaleString()}</td>
                                </tr>
                            `).join('') : '<tr><td colspan="3" style="text-align:center;">No login history yet</td></tr>'}
                        </tbody>
                    </table>
                </div>
            
            <div class="admin-actions">
                <button class="clear-btn" onclick="clearDatabase()">🗑️ Clear Database</button>
            </div>
    `;
    
    document.body.appendChild(adminPanel);
    adminPanel.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeAdminPanel() {
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function exportUsersData() {
    const usersDB = JSON.parse(localStorage.getItem('users_db'));
    const dataStr = JSON.stringify(usersDB, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'users_database.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

function exportContactsData() {
    const contactsDB = JSON.parse(localStorage.getItem('contacts_db'));
    const dataStr = JSON.stringify(contactsDB, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'contacts_database.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

function clearDatabase() {
    if (confirm('⚠️ Are you sure you want to clear ALL database records?\n\nThis will delete all users, contacts, and login history. This action cannot be undone!')) {
        if (confirm('⚠️ This is your FINAL warning! All data will be permanently deleted. Continue?')) {
            localStorage.setItem('users_db', JSON.stringify([]));
            localStorage.setItem('contacts_db', JSON.stringify([]));
            localStorage.setItem('signin_logs', JSON.stringify([]));
            alert('✅ Database has been cleared!');
            closeAdminPanel();
        }
    }
}

// Add admin button to navbar
function addAdminButton() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        const adminLi = document.createElement('li');
        adminLi.innerHTML = '<a href="#" onclick="showAdminLogin(); return false;">🔧 Admin</a>';
        navLinks.appendChild(adminLi);
    }
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    displayUserData();
    addAdminButton();
    
    // Add contact form listener
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
});

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('signInModal');
    if (event.target == modal) {
        closeSignInModal();
    }
};

// ==================== REVIEWS CAROUSEL ====================
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel-track');
    const cards = track?.querySelectorAll('.review-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    if (!cards || cards.length === 0) return;
    
    let currentIndex = 0;
    const totalCards = cards.length;
    
    // Create dots
    cards.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    
    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel();
    }
    
    nextBtn?.addEventListener('click', nextSlide);
    prevBtn?.addEventListener('click', prevSlide);
    
    setInterval(nextSlide, 5000);
});

// Counter Animation
const counters = document.querySelectorAll('.counter h3');
counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / 100;

        if(count < target){
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
});

// Dark Mode Toggle
document.getElementById('theme-toggle')?.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks?.classList.toggle('active');
});

document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navLinks?.classList.remove('active');
    });
});

// ==================== MODAL FUNCTIONS ====================

function openSignInModal() {
    const modal = document.getElementById('signInModal');
    if (modal) {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (isLoggedIn === 'true') {
            showUserDashboard();
            return;
        }
        
        showSignUpForm();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function showSignUpForm() {
    const signupContainer = document.getElementById('signupFormContainer');
    const signinContainer = document.getElementById('signinFormContainer');
    const signupStatus = document.getElementById('signupStatus');
    
    if (signupContainer && signinContainer) {
        signupContainer.style.display = 'block';
        signinContainer.style.display = 'none';
        
        if (signupStatus) {
            signupStatus.className = 'signin-status';
            signupStatus.textContent = '';
        }
    }
}

function showSignInForm() {
    const signupContainer = document.getElementById('signupFormContainer');
    const signinContainer = document.getElementById('signinFormContainer');
    const signinStatus = document.getElementById('signinStatus');
    
    if (signupContainer && signinContainer) {
        signupContainer.style.display = 'none';
        signinContainer.style.display = 'block';
        
        if (signinStatus) {
            signinStatus.className = 'signin-status';
            signinStatus.textContent = '';
        }
    }
}

function closeSignInModal() {
    const modal = document.getElementById('signInModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        const signinForm = document.getElementById('signinForm');
        if (signinForm) signinForm.reset();
        
        const signupForm = document.getElementById('signupForm');
        if (signupForm) signupForm.reset();
        
        const signinStatus = document.getElementById('signinStatus');
        if (signinStatus) {
            signinStatus.className = 'signin-status';
            signinStatus.textContent = '';
        }
        
        const signupStatus = document.getElementById('signupStatus');
        if (signupStatus) {
            signupStatus.className = 'signin-status';
            signupStatus.textContent = '';
        }
    }
}
