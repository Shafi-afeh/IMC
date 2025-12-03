// Consistent Splash Screen Loading - Matches App Theme
class ConsistentSplashScreen {
    constructor() {
        this.loadingProgress = 0;
        this.init();
    }

    init() {
        this.startLoadingAnimation();
    }

    startLoadingAnimation() {
        const progressBar = document.querySelector('.loading-progress');
        
        if (!progressBar) return;

        // Simulate loading progress
        const loadingInterval = setInterval(() => {
            this.loadingProgress += Math.random() * 10 + 5;
            
            if (this.loadingProgress >= 100) {
                this.loadingProgress = 100;
                clearInterval(loadingInterval);
                
                // Complete loading and transition to login
                setTimeout(() => {
                    this.completeLoading();
                }, 500);
            }
            
            // Update progress bar
            progressBar.style.width = `${this.loadingProgress}%`;
        }, 200);
    }

    completeLoading() {
        // Transition to login screen after a short delay
        setTimeout(() => {
            if (window.screenManager) {
                window.screenManager.showScreen('login-screen');
            } else {
                // Fallback transition
                const splashScreen = document.getElementById('splash-screen');
                if (splashScreen) {
                    splashScreen.classList.remove('active');
                    const loginScreen = document.getElementById('login-screen');
                    if (loginScreen) {
                        loginScreen.classList.add('active');
                    }
                }
            }
        }, 500);
    }
}

// Real App Navigation System
class AppNavigation {
    constructor() {
        this.currentPage = 'home';
        this.navItems = document.querySelectorAll('.nav-item');
        this.screens = document.querySelectorAll('.screen');
        this.init();
    }

    init() {
        this.bindNavigationEvents();
        this.setupHapticFeedback();
        this.initializePageStates();
    }

    bindNavigationEvents() {
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                if (page) {
                    this.navigateToPage(page, item);
                }
            });
        });
    }

    navigateToPage(page, navItem) {
        if (page === this.currentPage) return;

        // Add haptic feedback simulation
        this.simulateHapticFeedback();

        // Update active states
        this.updateActiveNav(navItem);
        
        // Show loading state
        this.showPageTransition();

        // Simulate page loading
        setTimeout(() => {
            this.showPage(page);
            this.hidePageTransition();
        }, 300);
    }

    updateActiveNav(activeItem) {
        this.navItems.forEach(item => {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');

        // Move active line indicator
        this.moveActiveLine(activeItem);
    }

    moveActiveLine(activeItem) {
        const activeLine = document.querySelector('.nav-active-line');
        if (activeLine) {
            const itemRect = activeItem.getBoundingClientRect();
            const containerRect = activeItem.parentElement.getBoundingClientRect();
            const left = itemRect.left - containerRect.left + (itemRect.width / 2);
            
            activeLine.style.left = `${left}px`;
            activeLine.style.opacity = '1';
        }
    }

    showPage(page) {
        // Hide all screens
        this.screens.forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(`${page}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentPage = page;
            
            // Initialize page-specific content
            this.initializePageContent(page);
        }
    }

    initializePageContent(page) {
        switch(page) {
            case 'home':
                this.initializeHomePage();
                break;
            case 'payment':
                this.initializePaymentPage();
                break;
            case 'history':
                this.initializeHistoryPage();
                break;
            case 'profile':
                this.initializeProfilePage();
                break;
            case 'chatbot':
                this.initializeChatbotPage();
                break;
        }
    }

    initializePageStates() {
        // Set initial active state
        const homeNav = document.querySelector('[data-page="home"]');
        if (homeNav) {
            this.updateActiveNav(homeNav);
        }
    }

    showPageTransition() {
        // Add loading overlay
        const overlay = document.createElement('div');
        overlay.className = 'page-transition-overlay';
        overlay.innerHTML = '<div class="loading-spinner"></div>';
        document.body.appendChild(overlay);
        
        setTimeout(() => {
            overlay.classList.add('active');
        }, 10);
    }

    hidePageTransition() {
        const overlay = document.querySelector('.page-transition-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => {
                overlay.remove();
            }, 300);
        }
    }

    simulateHapticFeedback() {
        // Simulate haptic feedback with visual response
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
        
        // Add visual feedback
        document.body.style.transform = 'scale(0.98)';
        setTimeout(() => {
            document.body.style.transform = 'scale(1)';
        }, 100);
    }

    setupHapticFeedback() {
        // Attach basic haptic feedback to navigation items
        this.navItems.forEach(item => {
            item.addEventListener('click', () => {
                this.simulateHapticFeedback();
            });
        });
    }

    // Page-specific initializations
    initializeHomePage() {
        console.log('🏠 Home page initialized');
        // Add home-specific logic
    }

    initializePaymentPage() {
        console.log('💳 Payment page initialized');
        // Add payment-specific logic
    }

    initializeHistoryPage() {
        console.log('📊 History page initialized');
        // Add history-specific logic
    }

    initializeProfilePage() {
        console.log('👤 Profile page initialized');
        // Add profile-specific logic
    }

    initializeChatbotPage() {
        console.log('🤖 Chatbot page initialized');
        // Add chatbot-specific logic
    }
}

// Real App Touch Interactions
class TouchInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.setupTouchFeedback();
        this.setupGestures();
        this.setupPullToRefresh();
    }

    setupTouchFeedback() {
        // Add touch feedback to all interactive elements
        const interactiveElements = document.querySelectorAll('button, .nav-item, a');
        
        interactiveElements.forEach(element => {
            element.addEventListener('touchstart', (e) => {
                element.style.transform = 'scale(0.95)';
                element.style.opacity = '0.8';
            });

            element.addEventListener('touchend', (e) => {
                setTimeout(() => {
                    element.style.transform = 'scale(1)';
                    element.style.opacity = '1';
                }, 150);
            });
        });
    }

    setupGestures() {
        let startY = 0;
        let startTime = 0;

        document.addEventListener('touchstart', (e) => {
            startY = e.touches[0].clientY;
            startTime = Date.now();
        });

        document.addEventListener('touchend', (e) => {
            const endY = e.changedTouches[0].clientY;
            const endTime = Date.now();
            const duration = endTime - startTime;
            const distance = startY - endY;

            // Detect swipe gestures
            if (duration < 300 && Math.abs(distance) > 50) {
                if (distance > 0) {
                    this.handleSwipeUp();
                } else {
                    this.handleSwipeDown();
                }
            }
        });
    }

    setupPullToRefresh() {
        let startY = 0;
        let isPulling = false;

        document.addEventListener('touchstart', (e) => {
            if (window.scrollY === 0) {
                startY = e.touches[0].clientY;
                isPulling = true;
            }
        });

        document.addEventListener('touchmove', (e) => {
            if (isPulling) {
                const currentY = e.touches[0].clientY;
                const pullDistance = currentY - startY;

                if (pullDistance > 0) {
                    this.showPullIndicator(pullDistance);
                }
            }
        });

        document.addEventListener('touchend', (e) => {
            if (isPulling) {
                this.hidePullIndicator();
                isPulling = false;
            }
        });
    }

    showPullIndicator(distance) {
        // Show pull-to-refresh indicator
        const indicator = document.querySelector('.pull-refresh-indicator') || this.createPullIndicator();
        const opacity = Math.min(distance / 200, 1);
        indicator.style.opacity = opacity;
        indicator.style.transform = `translateY(${Math.min(distance, 100)}px)`;
    }

    hidePullIndicator() {
        const indicator = document.querySelector('.pull-refresh-indicator');
        if (indicator) {
            indicator.style.opacity = '0';
            indicator.style.transform = 'translateY(0)';
        }
    }

    createPullIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'pull-refresh-indicator';
        indicator.innerHTML = '<div class="refresh-icon">🔄</div>';
        document.body.appendChild(indicator);
        return indicator;
    }

    handleSwipeUp() {
        console.log('📱 Swipe up detected');
        // Handle swipe up (e.g., show details)
    }

    handleSwipeDown() {
        console.log('📱 Swipe down detected');
        // Handle swipe down (e.g., refresh)
    }
}

// Real App Status Bar Manager
class StatusBarManager {
    constructor() {
        this.init();
    }

    init() {
        this.updateStatusBar();
        // this.setupNetworkMonitoring(); // Commented out to prevent error
    }

    updateStatusBar() {
        // Simulate status bar updates
        this.updateTime();
        this.updateBattery();
        this.updateNetworkStatus();
    }

    updateTime() {
        const updateTimeDisplay = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false 
            });
            
            // Update time display (if implemented)
            console.log(`🕐 ${timeString}`);
        };

        updateTimeDisplay();
        setInterval(updateTimeDisplay, 60000); // Update every minute
    }

    updateBattery() {
        if ('getBattery' in navigator) {
            navigator.getBattery().then(battery => {
                const updateBatteryLevel = () => {
                    const level = Math.round(battery.level * 100);
                    console.log(`🔋 Battery: ${level}%`);
                };

                updateBatteryLevel();
                battery.addEventListener('levelchange', updateBatteryLevel);
            });
        }
    }

    updateNetworkStatus() {
        const updateConnection = () => {
            if (navigator.connection) {
                const connection = navigator.connection;
                console.log(`📶 Network: ${connection.effectiveType || 'Unknown'}`);
            }
        };

        updateConnection();
        
        if (navigator.connection) {
            navigator.connection.addEventListener('change', updateConnection);
        }
    }
}

// Initialize all app systems
document.addEventListener('DOMContentLoaded', () => {
    // Initialize splash screen
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        splashScreen.classList.add('active');
        new ConsistentSplashScreen();
    }

    // Initialize app navigation
    new AppNavigation();

    // Initialize touch interactions
    new TouchInteractions();

    // Initialize status bar manager
    new StatusBarManager();

    // Add page transition styles
    const style = document.createElement('style');
    style.textContent = `
        .page-transition-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(26, 0, 0, 0.95);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .page-transition-overlay.active {
            opacity: 1;
        }

        .loading-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid rgba(220, 20, 60, 0.2);
            border-top: 3px solid #DC143C;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .pull-refresh-indicator {
            position: fixed;
            top: -50px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(26, 0, 0, 0.9);
            backdrop-filter: blur(10px);
            padding: 1rem 2rem;
            border-radius: 0 0 20px 20px;
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 1001;
        }

        .refresh-icon {
            font-size: 1.5rem;
            animation: rotate 1s linear infinite;
        }

        @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        body {
            transition: transform 0.1s ease;
        }
    `;
    document.head.appendChild(style);
});

// Login Function
function handleLogin(event) {
    event.preventDefault();
    console.log('🔐 Login attempt...');
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username && password) {
        // Simulate login validation
        console.log('✅ Login successful, redirecting to dashboard...');
        
        // Show success notification
        showNotification('Login successful! Welcome back! 🎉', 'success');
        
        // Redirect to home screen
        setTimeout(() => {
            if (window.screenManager) {
                window.screenManager.showScreen('home-screen');
            } else {
                // Fallback if screenManager not available
                const screens = document.querySelectorAll('.screen');
                screens.forEach(screen => screen.classList.remove('active'));
                const homeScreen = document.getElementById('home-screen');
                if (homeScreen) {
                    homeScreen.classList.add('active');
                }
            }
        }, 1000);
    } else {
        // Show error notification
        showNotification('Please enter your credentials', 'error');
    }
}

// Notification Function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00D09C, #007BFF)' : 
                     type === 'error' ? 'linear-gradient(135deg, #FF6B6B, #DC143C)' : 
                     'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Initialize ScreenManager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initializing BOLOS app...');
    window.screenManager = new ScreenManager();
});

// BOLOS - Premium Indonesian Student Finance App JavaScript

// Debug: Check if page loads
console.log('🔧 Script loaded successfully!');
console.log('🔧 DOM ready:', document.readyState);

// Due Date Modal Functions
function openDueDateModal() {
    console.log('🔔 Opening due date modal...');
    const modal = document.getElementById('due-date-modal');
    if (modal) {
        modal.classList.add('active');
        console.log('✅ Modal found and activated');
        // Simulate haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    } else {
        console.error('❌ Modal not found!');
    }
}

function closeDueDateModal() {
    console.log('🔔 Closing due date modal...');
    const modal = document.getElementById('due-date-modal');
    if (modal) {
        modal.classList.remove('active');
        console.log('✅ Modal deactivated');
    } else {
        console.error('❌ Modal not found!');
    }
}

// Enhanced BUDI Chatbot Functions
function toggleChatbot() {
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotBubble = document.querySelector('.chatbot-bubble');
    
    chatbotWindow.classList.toggle('active');
    
    if (chatbotWindow.classList.contains('active')) {
        chatbotBubble.style.transform = 'scale(0)';
        setTimeout(() => {
            chatbotBubble.style.display = 'none';
        }, 300);
        
        // Focus on input when opened
        setTimeout(() => {
            const input = document.getElementById('chatbot-input');
            if (input) input.focus();
        }, 500);
    } else {
        chatbotBubble.style.display = 'flex';
        setTimeout(() => {
            chatbotBubble.style.transform = 'scale(1)';
        }, 50);
    }
}

function sendMessage() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim();
    
    if (message) {
        addUserMessage(message);
        input.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Simulate bot response
        setTimeout(() => {
            removeTypingIndicator();
            addBotResponse(message);
        }, 1500);
    }
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendQuickReply(message) {
    addUserMessage(message);
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        addBotResponse(message);
    }, 1200);
}

function addUserMessage(message) {
    const messagesContainer = document.querySelector('.chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<p>${message}</p>`;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addBotResponse(userMessage) {
    const messagesContainer = document.querySelector('.chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    
    let response = getBotResponse(userMessage);
    messageDiv.innerHTML = `<p>${response}</p>`;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(message) {
    const responses = {
        'cek tagihan saya': 'Total tagihan kamu untuk semester ini adalah Rp 8.700.000. Sudah terbayar Rp 5.200.000, sisa Rp 3.500.000. Deadline pembayaran: 12 hari lagi.',
        'dispensation eligible': 'Berdasarkan IPK 3.72, kamu eligible untuk dispensasi! Kamu bisa hemat hingga Rp 700.000. Ingin saya bantu proses pengajuannya?',
        'extend deadline': 'Saya bisa bantu ajukan perpanjangan deadline. Biasanya maksimal 7 hari. Apa alasan kamu membutuhkan perpanjangan?',
        'payment deadline': 'Deadline pembayaran UKT Ganjil 2024/2025 adalah 27 November 2024. Masih ada 12 hari lagi. Jangan sampai terlambat ya!',
        'installment options': 'Kamu punya 3 opsi cicilan: 3x (Rp 1.167.000/bulan), 6x (Rp 625.000/bulan), atau 12x (Rp 350.000/bulan). Mana yang cocok untuk kamu?',
        'default': 'Saya mengerti. Bisa kamu jelaskan lebih detail? Atau coba fitur-fitur yang tersedia di atas ya!'
    };
    
    const lowerMessage = message.toLowerCase();
    for (const [key, value] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return value;
        }
    }
    
    return responses.default;
}

function showTypingIndicator() {
    const messagesContainer = document.querySelector('.chatbot-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function toggleVoiceRecording() {
    const voiceBtn = document.querySelector('.voice-btn');
    
    if (voiceBtn.classList.contains('recording')) {
        // Stop recording
        voiceBtn.classList.remove('recording');
        voiceBtn.innerHTML = '🎤';
        voiceBtn.title = 'Voice Input';
        
        // Simulate voice processing
        setTimeout(() => {
            addUserMessage('Voice message sent');
            showTypingIndicator();
            
            setTimeout(() => {
                removeTypingIndicator();
                addBotResponse('Saya menerima voice message kamu. Ada yang bisa saya bantu?');
            }, 1500);
        }, 500);
    } else {
        // Start recording
        voiceBtn.classList.add('recording');
        voiceBtn.innerHTML = '⏹️';
        voiceBtn.title = 'Stop Recording';
        
        // Simulate recording for 3 seconds
        setTimeout(() => {
            if (voiceBtn.classList.contains('recording')) {
                toggleVoiceRecording();
            }
        }, 3000);
    }
}

function handleFeature(feature) {
    const messagesContainer = document.querySelector('.chatbot-messages');
    
    // Remove existing feature suggestions
    const existingFeatures = document.querySelector('.chatbot-features');
    const existingSuggestions = document.querySelector('.chatbot-suggestions');
    const existingQuickReplies = document.querySelector('.quick-replies');
    
    if (existingFeatures) existingFeatures.remove();
    if (existingSuggestions) existingSuggestions.remove();
    if (existingQuickReplies) existingQuickReplies.remove();
    
    // Add user message
    addUserMessage(`Show me ${feature} features`);
    
    // Show typing indicator
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        
        let response = '';
        let quickReplies = [];
        
        switch(feature) {
            case 'payment':
                response = 'Saya bisa bantu kamu dengan semua hal terkait pembayaran! Apa yang kamu butuhkan?';
                quickReplies = ['Check bills', 'Payment methods', 'Installment options', 'Payment history'];
                break;
            case 'status':
                response = 'Saya bisa bantu track status pengajuan kamu. Apa yang ingin kamu lihat?';
                quickReplies = ['Dispensation status', 'Payment status', 'Application history', 'Timeline'];
                break;
            case 'info':
                response = 'Berikut info akademik yang bisa saya bantu:';
                quickReplies = ['My profile', 'Academic records', 'Schedule', 'Grades'];
                break;
            case 'help':
                response = 'Saya di sini untuk membantu! Pilih topik di bawah:';
                quickReplies = ['FAQs', 'Contact support', 'Report issue', 'User guide'];
                break;
        }
        
        // Add bot response
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        messageDiv.innerHTML = `<p>${response}</p>`;
        messagesContainer.appendChild(messageDiv);
        
        // Add new quick replies
        const quickRepliesDiv = document.createElement('div');
        quickRepliesDiv.className = 'quick-replies';
        
        quickReplies.forEach(reply => {
            const button = document.createElement('button');
            button.className = 'quick-reply';
            button.textContent = reply;
            button.onclick = () => sendQuickReply(reply);
            quickRepliesDiv.appendChild(button);
        });
        
        messagesContainer.appendChild(quickRepliesDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1200);
}

function handleSuggestion(suggestion) {
    const messagesContainer = document.querySelector('.chatbot-messages');
    
    // Remove existing suggestions
    const existingSuggestions = document.querySelector('.chatbot-suggestions');
    if (existingSuggestions) existingSuggestions.remove();
    
    // Add user message
    addUserMessage(`Tell me about ${suggestion}`);
    
    // Show typing indicator
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        
        let response = '';
        switch(suggestion) {
            case 'bill':
                response = 'Total tagihan kamu: Rp 8.700.000 (UKT Ganjil 2024/2025). Sudah dibayar: Rp 5.200.000. Sisa: Rp 3.500.000. Deadline: 12 hari lagi. Ingin lihat rincian lengkap?';
                break;
            case 'deadline':
                response = 'Deadline pembayaran: 27 November 2024 (12 hari lagi). Jika butuh perpanjangan, saya bisa bantu ajukan dispensasi. Ingin coba?';
                break;
            case 'dispensation':
                response = 'Dengan IPK 3.72, kamu eligible untuk dispensasi hemat Rp 700.000! Syarat: tidak ada tunggakan sebelumnya. Ingin saya bantu proses pengajuannya?';
                break;
            case 'installment':
                response = 'Opsi cicilan tersedia: 3x (Rp 1.167.000/bulan), 6x (Rp 625.000/bulan), atau 12x (Rp 350.000/bulan). Mana yang sesuai budget kamu?';
                break;
        }
        
        addBotResponse(response);
    }, 1200);
}

// Hero Section Functions
function showPaymentOptions() {
    console.log('💳 Opening payment options...');
    
    // Create payment modal if it doesn't exist
    if (!document.getElementById('payment-modal')) {
        createPaymentModal();
    }
    
    const modal = document.getElementById('payment-modal');
    if (modal) {
        modal.classList.add('active');
        console.log('✅ Payment modal opened');
        
        // Simulate haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        
        // Animate stats
        animateStats();
    } else {
        console.error('❌ Payment modal not found!');
    }
}

function showDetailedStatement() {
    console.log('📊 Opening detailed statement...');
    
    // Create statement modal if it doesn't exist
    if (!document.getElementById('statement-modal')) {
        createStatementModal();
    }
    
    const modal = document.getElementById('statement-modal');
    if (modal) {
        modal.classList.add('active');
        console.log('✅ Statement modal opened');
        
        // Simulate haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        
        // Load statement data
        loadStatementData();
    } else {
        console.error('❌ Statement modal not found!');
    }
}

function createPaymentModal() {
    const modalHTML = `
        <div id="payment-modal" class="modal">
            <div class="modal-content payment-modal-premium">
                <div class="modal-header-premium">
                    <h2>Complete Your Payment</h2>
                    <button class="close-btn" onclick="closePaymentModal()">✕</button>
                </div>
                
                <div class="payment-summary">
                    <div class="summary-item">
                        <span class="label">Total Amount</span>
                        <span class="value">Rp 3.500.000</span>
                    </div>
                    <div class="summary-item">
                        <span class="label">Due Date</span>
                        <span class="value">Nov 27, 2024</span>
                    </div>
                    <div class="summary-item urgent">
                        <span class="label">Days Remaining</span>
                        <span class="value urgent">12 days</span>
                    </div>
                </div>
                
                <div class="payment-methods">
                    <h3>Choose Payment Method</h3>
                    <div class="method-grid">
                        <button class="method-card" onclick="selectPaymentMethod('qris')">
                            <div class="method-icon">📱</div>
                            <div class="method-info">
                                <h4>QRIS</h4>
                                <p>Scan & Pay</p>
                            </div>
                        </button>
                        <button class="method-card" onclick="selectPaymentMethod('transfer')">
                            <div class="method-icon">🏦</div>
                            <div class="method-info">
                                <h4>Bank Transfer</h4>
                                <p>Virtual Account</p>
                            </div>
                        </button>
                        <button class="method-card" onclick="selectPaymentMethod('ewallet')">
                            <div class="method-icon">💳</div>
                            <div class="method-info">
                                <h4>E-Wallet</h4>
                                <p>Gopay, OVO, Dana</p>
                            </div>
                        </button>
                        <button class="method-card" onclick="selectPaymentMethod('credit')">
                            <div class="method-icon">💳</div>
                            <div class="method-info">
                                <h4>Credit Card</h4>
                                <p>Installment Available</p>
                            </div>
                        </button>
                    </div>
                </div>
                
                <div class="payment-actions">
                    <button class="cancel-btn" onclick="closePaymentModal()">Cancel</button>
                    <button class="proceed-btn" onclick="proceedToPayment()">Proceed to Payment</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function createStatementModal() {
    const modalHTML = `
        <div id="statement-modal" class="modal">
            <div class="modal-content statement-modal-premium">
                <div class="modal-header-premium">
                    <h2>Payment Statement</h2>
                    <button class="close-btn" onclick="closeStatementModal()">✕</button>
                </div>
                
                <div class="statement-period">
                    <span class="period-label">Academic Year</span>
                    <span class="period-value">2024/2025 - Odd Semester</span>
                </div>
                
                <div class="statement-details">
                    <div class="detail-section">
                        <h3>Bill Breakdown</h3>
                        <div class="detail-item">
                            <span>Tuition Fee</span>
                            <span>Rp 6.500.000</span>
                        </div>
                        <div class="detail-item">
                            <span>Laboratorium Fee</span>
                            <span>Rp 800.000</span>
                        </div>
                        <div class="detail-item">
                            <span>Administration Fee</span>
                            <span>Rp 400.000</span>
                        </div>
                        <div class="detail-item total">
                            <span>Total Amount</span>
                            <span>Rp 8.700.000</span>
                        </div>
                    </div>
                    
                    <div class="detail-section">
                        <h3>Payment History</h3>
                        <div class="payment-record">
                            <div class="record-date">Oct 15, 2024</div>
                            <div class="record-amount">Rp 2.000.000</div>
                            <div class="record-status completed">Completed</div>
                        </div>
                        <div class="payment-record">
                            <div class="record-date">Nov 1, 2024</div>
                            <div class="record-amount">Rp 3.200.000</div>
                            <div class="record-status completed">Completed</div>
                        </div>
                        <div class="payment-record">
                            <div class="record-date">Nov 10, 2024</div>
                            <div class="record-amount">Rp 0</div>
                            <div class="record-status pending">Pending</div>
                        </div>
                    </div>
                    
                    <div class="detail-section summary">
                        <h3>Summary</h3>
                        <div class="summary-row">
                            <span>Total Paid</span>
                            <span class="positive">Rp 5.200.000</span>
                        </div>
                        <div class="summary-row">
                            <span>Remaining</span>
                            <span class="urgent">Rp 3.500.000</span>
                        </div>
                        <div class="summary-row">
                            <span>Progress</span>
                            <span>60% Complete</span>
                        </div>
                    </div>
                </div>
                
                <div class="statement-actions">
                    <button class="download-btn" onclick="downloadStatement()">
                        <span class="btn-icon">📥</span>
                        Download PDF
                    </button>
                    <button class="close-statement-btn" onclick="closeStatementModal()">Close</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closePaymentModal() {
    const modal = document.getElementById('payment-modal');
    if (modal) {
        modal.classList.remove('active');
        console.log('🔔 Payment modal closed');
    }
}

function closeStatementModal() {
    const modal = document.getElementById('statement-modal');
    if (modal) {
        modal.classList.remove('active');
        console.log('🔔 Statement modal closed');
    }
}

function selectPaymentMethod(method) {
    console.log(`💳 Selected payment method: ${method}`);
    
    // Update UI to show selected method
    const methodCards = document.querySelectorAll('.method-card');
    methodCards.forEach(card => card.classList.remove('selected'));
    
    event.currentTarget.classList.add('selected');
    
    // Store selected method
    window.selectedPaymentMethod = method;
    
    // Enable proceed button
    const proceedBtn = document.querySelector('.proceed-btn');
    if (proceedBtn) {
        proceedBtn.disabled = false;
        proceedBtn.classList.add('active');
    }
}

function proceedToPayment() {
    if (!window.selectedPaymentMethod) {
        showNotification('Please select a payment method', 'error');
        return;
    }
    
    console.log(`💳 Proceeding with ${window.selectedPaymentMethod} payment...`);
    
    // Simulate payment processing
    showNotification('Processing payment...', 'info');
    
    setTimeout(() => {
        showNotification('Payment successful! Thank you for your payment.', 'success');
        closePaymentModal();
        
        // Update UI to reflect payment
        updatePaymentStatus();
    }, 2000);
}

function downloadStatement() {
    console.log('📥 Downloading statement PDF...');
    showNotification('Preparing statement PDF...', 'info');
    
    setTimeout(() => {
        showNotification('Statement PDF downloaded successfully!', 'success');
    }, 1500);
}

function loadStatementData() {
    console.log('📊 Loading statement data...');
    // Simulate loading data
    setTimeout(() => {
        console.log('✅ Statement data loaded');
    }, 500);
}

function updatePaymentStatus() {
    // Update progress ring
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.setProperty('--progress', '70%');
    }
    
    // Update percentage text
    const progressPercentage = document.querySelector('.progress-percentage');
    if (progressPercentage) {
        progressPercentage.textContent = '70%';
    }
    
    // Update amount text
    const progressAmount = document.querySelector('.progress-amount');
    if (progressAmount) {
        progressAmount.textContent = 'Rp 6.1M paid';
    }
    
    // Update stats
    const statValue = document.querySelector('.stat-value');
    if (statValue) {
        statValue.textContent = 'Rp 2.6M';
    }
    
    const statLabel = document.querySelector('.stat-label');
    if (statLabel) {
        statLabel.textContent = 'Remaining';
    }
    
    console.log('✅ Payment status updated');
}

function animateStats() {
    const statCards = document.querySelectorAll('.stat-card-premium');
    statCards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }
    
    .modal.active {
        opacity: 1;
        visibility: visible;
    }
    
    .payment-modal-premium,
    .statement-modal-premium {
        background: linear-gradient(135deg, rgba(42, 0, 0, 0.95), rgba(139, 0, 0, 0.9));
        backdrop-filter: blur(20px);
        border: 1px solid rgba(220, 20, 60, 0.3);
        border-radius: 24px;
        padding: 2rem;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(220, 20, 60, 0.4);
    }
    
    .modal-header-premium {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .modal-header-premium h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #FFFFFF;
        margin: 0;
    }
    
    .close-btn {
        background: rgba(220, 20, 60, 0.2);
        border: 1px solid rgba(220, 20, 60, 0.3);
        color: #FF6B6B;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .close-btn:hover {
        background: rgba(220, 20, 60, 0.3);
        color: #FFFFFF;
        transform: scale(1.1);
    }
    
    .payment-summary {
        background: rgba(220, 20, 60, 0.1);
        border: 1px solid rgba(220, 20, 60, 0.2);
        border-radius: 16px;
        padding: 1.5rem;
        margin-bottom: 2rem;
    }
    
    .summary-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.75rem;
    }
    
    .summary-item:last-child {
        margin-bottom: 0;
    }
    
    .summary-item .label {
        color: #CCCCCC;
        font-size: 0.9rem;
    }
    
    .summary-item .value {
        color: #FFFFFF;
        font-weight: 600;
        font-size: 1rem;
    }
    
    .summary-item .value.urgent {
        color: #FF6B6B;
    }
    
    .payment-methods h3 {
        font-size: 1.2rem;
        font-weight: 600;
        color: #FFFFFF;
        margin: 0 0 1rem 0;
    }
    
    .method-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
        margin-bottom: 2rem;
    }
    
    .method-card {
        background: rgba(42, 0, 0, 0.9);
        border: 1px solid rgba(220, 20, 60, 0.2);
        border-radius: 12px;
        padding: 1rem;
        display: flex;
        align-items: center;
        gap: 1rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .method-card:hover {
        background: rgba(220, 20, 60, 0.1);
        border-color: rgba(220, 20, 60, 0.4);
        transform: translateY(-2px);
    }
    
    .method-card.selected {
        background: rgba(220, 20, 60, 0.2);
        border-color: #DC143C;
    }
    
    .method-icon {
        font-size: 1.5rem;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #DC143C, #8B0000);
        border-radius: 10px;
    }
    
    .method-info h4 {
        font-size: 0.9rem;
        font-weight: 600;
        color: #FFFFFF;
        margin: 0 0 0.25rem 0;
    }
    
    .method-info p {
        font-size: 0.8rem;
        color: #CCCCCC;
        margin: 0;
    }
    
    .payment-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
    }
    
    .cancel-btn {
        background: rgba(220, 20, 60, 0.1);
        border: 1px solid rgba(220, 20, 60, 0.3);
        color: #FF6B6B;
        padding: 0.75rem 1.5rem;
        border-radius: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .cancel-btn:hover {
        background: rgba(220, 20, 60, 0.2);
        color: #FFFFFF;
    }
    
    .proceed-btn {
        background: linear-gradient(135deg, #DC143C, #8B0000);
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(220, 20, 60, 0.3);
    }
    
    .proceed-btn:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(220, 20, 60, 0.4);
    }
    
    .proceed-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    
    .statement-period {
        background: linear-gradient(135deg, rgba(220, 20, 60, 0.2), rgba(42, 0, 0, 0.9));
        border: 1px solid rgba(220, 20, 60, 0.3);
        border-radius: 12px;
        padding: 1rem;
        margin-bottom: 2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .period-label {
        color: #CCCCCC;
        font-size: 0.9rem;
    }
    
    .period-value {
        color: #FFFFFF;
        font-weight: 600;
    }
    
    .detail-section {
        margin-bottom: 2rem;
    }
    
    .detail-section h3 {
        font-size: 1.1rem;
        font-weight: 600;
        color: #FFFFFF;
        margin: 0 0 1rem 0;
    }
    
    .detail-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 0;
        border-bottom: 1px solid rgba(220, 20, 60, 0.1);
    }
    
    .detail-item:last-child {
        border-bottom: none;
    }
    
    .detail-item.total {
        font-weight: 600;
        color: #FFFFFF;
        padding-top: 1rem;
        border-top: 2px solid rgba(220, 20, 60, 0.3);
    }
    
    .payment-record {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr;
        gap: 1rem;
        padding: 0.75rem 0;
        border-bottom: 1px solid rgba(220, 20, 60, 0.1);
        align-items: center;
    }
    
    .record-date {
        color: #CCCCCC;
        font-size: 0.9rem;
    }
    
    .record-amount {
        color: #FFFFFF;
        font-weight: 600;
        text-align: right;
    }
    
    .record-status {
        text-align: right;
        font-size: 0.8rem;
        font-weight: 600;
        padding: 0.2rem 0.5rem;
        border-radius: 8px;
    }
    
    .record-status.completed {
        background: rgba(0, 208, 156, 0.2);
        color: #00D09C;
    }
    
    .record-status.pending {
        background: rgba(255, 107, 107, 0.2);
        color: #FF6B6B;
    }
    
    .summary-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0;
    }
    
    .summary-row span:first-child {
        color: #CCCCCC;
    }
    
    .summary-row span:last-child {
        font-weight: 600;
    }
    
    .summary-row .positive {
        color: #00D09C;
    }
    
    .summary-row .urgent {
        color: #FF6B6B;
    }
    
    .statement-actions {
        display: flex;
        gap: 1rem;
        justify-content: space-between;
        align-items: center;
        padding-top: 1.5rem;
        border-top: 1px solid rgba(220, 20, 60, 0.2);
    }
    
    .download-btn {
        background: linear-gradient(135deg, #DC143C, #8B0000);
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        box-shadow: 0 4px 15px rgba(220, 20, 60, 0.3);
    }
    
    .download-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(220, 20, 60, 0.4);
    }
    
    .close-statement-btn {
        background: rgba(220, 20, 60, 0.1);
        border: 1px solid rgba(220, 20, 60, 0.3);
        color: #FF6B6B;
        padding: 0.75rem 1.5rem;
        border-radius: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .close-statement-btn:hover {
        background: rgba(220, 20, 60, 0.2);
        color: #FFFFFF;
    }
    
    @media (max-width: 768px) {
        .method-grid {
            grid-template-columns: 1fr;
        }
        
        .payment-actions {
            flex-direction: column;
        }
        
        .cancel-btn,
        .proceed-btn {
            width: 100%;
        }
        
        .statement-actions {
            flex-direction: column;
            gap: 1rem;
        }
        
        .download-btn,
        .close-statement-btn {
            width: 100%;
        }
        
        .payment-record {
            grid-template-columns: 1fr;
            gap: 0.5rem;
        }
        
        .record-amount,
        .record-status {
            text-align: left;
        }
    }
`;
document.head.appendChild(style);

// Navigation Menu Functions
function toggleMenu() {
    console.log('🍔 Toggling navigation menu...');
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
        console.log('✅ Menu toggled:', navMenu.classList.contains('active') ? 'opened' : 'closed');
        
        // Simulate haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(30);
        }
        
        // Animate hamburger lines
        const menuBtn = document.querySelector('.menu-btn');
        if (menuBtn) {
            menuBtn.classList.toggle('active');
        }
    } else {
        console.error('❌ Navigation menu not found!');
    }
}

function closeMenu() {
    console.log('🍔 Closing navigation menu...');
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        navMenu.classList.remove('active');
        console.log('✅ Menu closed');
        
        // Reset hamburger animation
        const menuBtn = document.querySelector('.menu-btn');
        if (menuBtn) {
            menuBtn.classList.remove('active');
        }
    }
}

function logout() {
    console.log('🚪 Logging out...');
    // Show confirmation
    if (confirm('Are you sure you want to logout?')) {
        // Close menu first
        closeMenu();
        // Redirect to login screen
        setTimeout(() => {
            if (window.screenManager) {
                window.screenManager.showScreen('login-screen');
            } else {
                location.reload();
            }
        }, 300);
    }
}

// Notification Center Functions
function toggleNotificationCenter() {
    console.log('🔔 Toggling notification center...');
    const notificationCenter = document.getElementById('notification-center');
    if (notificationCenter) {
        notificationCenter.classList.toggle('active');
        console.log('✅ Notification center toggled:', notificationCenter.classList.contains('active') ? 'opened' : 'closed');
        
        // Simulate haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(30);
        }
        
        // Close menu if open
        closeMenu();
    } else {
        console.error('❌ Notification center not found!');
    }
}

function closeNotificationCenter() {
    console.log('🔔 Closing notification center...');
    const notificationCenter = document.getElementById('notification-center');
    if (notificationCenter) {
        notificationCenter.classList.remove('active');
        console.log('✅ Notification center closed');
    }
}

function markAllAsRead() {
    console.log('📖 Marking all notifications as read...');
    const unreadItems = document.querySelectorAll('.notification-item.unread');
    unreadItems.forEach(item => {
        item.classList.remove('unread');
    });
    
    // Update badge count
    const badge = document.querySelector('.notification-badge');
    if (badge) {
        badge.textContent = '0';
        badge.style.display = 'none';
    }
    
    // Show success message
    showNotification('All notifications marked as read', 'success');
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `toast-notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">✕</button>
    `;

    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? 'var(--success)' : 
                    type === 'error' ? 'var(--error)' : 
                    type === 'warning' ? 'var(--warning)' : 'var(--accent-red)',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        zIndex: '5000',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '300px',
        fontWeight: '500'
    });

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Filter notifications
function setupNotificationFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const notificationItems = document.querySelectorAll('.notification-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter notifications
            const filter = button.dataset.filter;
            notificationItems.forEach(item => {
                if (filter === 'all' || item.dataset.type === filter) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Face ID Scanner Functions
let stream = null;
let currentCamera = 'user'; // 'user' for front camera, 'environment' for back camera

async function startFaceID() {
    console.log('👤 Starting Face ID scanner...');
    const overlay = document.getElementById('faceid-overlay');
    const video = document.getElementById('camera-video');
    
    try {
        // Check if HTTPS
        if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
            console.warn('⚠️ Camera access requires HTTPS in most browsers');
            showNotification('Camera access requires HTTPS. Some features may not work.', 'warning');
        }
        
        // Show overlay immediately
        overlay.classList.add('active');
        
        // Request camera access immediately
        console.log('📷 Requesting camera access...');
        
        // Check if mediaDevices is available
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error('Camera API not supported in this browser');
        }
        
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: currentCamera,
                width: { ideal: 640 },
                height: { ideal: 480 }
            },
            audio: false
        });
        
        console.log('✅ Camera access granted');
        
        // Set video source
        video.srcObject = stream;
        
        // Wait for video to be ready
        video.onloadedmetadata = () => {
            console.log('📹 Camera loaded successfully');
            video.play();
            
            // Set canvas size
            const canvas = document.getElementById('camera-canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            
            // Wait 2 seconds before starting detection
            setTimeout(() => {
                startFaceDetection();
            }, 2000);
        };
        
        // Handle video errors
        video.onerror = (error) => {
            console.error('❌ Video error:', error);
            throw new Error('Failed to load video stream');
        };
        
        // Simulate haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        
    } catch (error) {
        console.error('❌ Camera access failed:', error);
        
        // Show error message to user
        const statusTitle = document.getElementById('status-title');
        const statusDescription = document.getElementById('status-description');
        
        if (error.name === 'NotAllowedError' || error.message.includes('Permission denied')) {
            statusTitle.textContent = 'Camera Permission Denied';
            statusDescription.textContent = 'Please allow camera access and try again';
            showNotification('Camera permission denied. Please allow camera access in your browser settings.', 'error');
        } else if (error.name === 'NotFoundError' || error.message.includes('No camera')) {
            statusTitle.textContent = 'No Camera Found';
            statusDescription.textContent = 'Please connect a camera and try again';
            showNotification('No camera found. Please connect a camera.', 'error');
        } else if (error.name === 'NotSupportedError' || error.message.includes('not supported')) {
            statusTitle.textContent = 'Camera Not Supported';
            statusDescription.textContent = 'Your browser does not support camera access';
            showNotification('Camera not supported in this browser. Please try a different browser.', 'error');
        } else if (error.name === 'NotReadableError' || error.message.includes('in use')) {
            statusTitle.textContent = 'Camera in Use';
            statusDescription.textContent = 'Camera is being used by another application';
            showNotification('Camera is already in use. Please close other applications using the camera.', 'error');
        } else {
            statusTitle.textContent = 'Camera Error';
            statusDescription.textContent = 'Failed to access camera. Please try again';
            showNotification('Camera access failed: ' + error.message, 'error');
        }
        
        // Fallback to simulation mode after 3 seconds
        setTimeout(() => {
            console.log('🎭 Falling back to simulation mode...');
            startSimulationMode();
        }, 3000);
    }
}

function startFaceDetection() {
    console.log('🔍 Starting face detection...');
    
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    const context = canvas.getContext('2d');
    const statusTitle = document.getElementById('status-title');
    const statusDescription = document.getElementById('status-description');
    const progressFill = document.querySelector('.progress-fill');
    const progressSteps = document.querySelectorAll('.step');
    
    let faceDetected = false;
    let detectionAttempts = 0;
    let scanProgress = 0;
    let noFaceCount = 0;
    
    // Set canvas size
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Reset UI
    statusTitle.textContent = 'Position Your Face';
    statusDescription.textContent = 'Please center your face in the frame';
    progressFill.style.width = '0%';
    progressSteps.forEach(step => step.classList.remove('active'));
    
    console.log('🎯 Starting continuous face detection...');
    
    // Start continuous face detection - NO AUTO CLOSE
    const detectionInterval = setInterval(() => {
        if (!video.videoWidth || !video.videoHeight) {
            console.log('⏳ Waiting for video...');
            return;
        }
        
        // Draw current frame to canvas
        context.drawImage(video, 0, 0);
        
        // Simulate face detection
        const hasFace = simulateFaceDetection(context, canvas.width, canvas.height);
        detectionAttempts++;
        
        console.log(`🔍 Detection attempt ${detectionAttempts}: Face detected = ${hasFace}`);
        
        // Update UI based on detection
        if (hasFace && !faceDetected) {
            faceDetected = true;
            console.log('😊 Face detected! Hold still...');
            statusTitle.textContent = 'Face Detected';
            statusDescription.textContent = 'Hold still while we scan...';
            
            // Update progress when face detected
            scanProgress = 20;
            progressFill.style.width = scanProgress + '%';
            updateProgressStep(1, progressSteps);
            
        } else if (!hasFace) {
            noFaceCount++;
            
            // Show "no face" message every 3 seconds
            if (noFaceCount % 30 === 0) { // Every 3 seconds (30 * 100ms)
                statusTitle.textContent = 'No Face Detected';
                statusDescription.textContent = 'Please position your face in the frame';
                console.log('❌ No face detected, please adjust position');
            }
            
            // Very slow progress even without face (to show it's working)
            if (scanProgress < 10) {
                scanProgress += 0.05;
                progressFill.style.width = scanProgress + '%';
            }
        }
        
        // Continue scanning if face was detected - BUT DON'T AUTO COMPLETE
        if (faceDetected && scanProgress < 90) {
            scanProgress += 0.2; // Very slow progress
            progressFill.style.width = scanProgress + '%';
            
            // Update progress steps
            if (scanProgress > 40) updateProgressStep(2, progressSteps);
            if (scanProgress > 60) updateProgressStep(3, progressSteps);
            if (scanProgress > 80) updateProgressStep(4, progressSteps);
            
            // When progress is high, show "ready to capture" message
            if (scanProgress > 85) {
                statusTitle.textContent = 'Ready to Capture';
                statusDescription.textContent = 'Click Capture button to complete';
            }
        }
        
        // NEVER AUTO COMPLETE - Only manual capture or timeout
        if (detectionAttempts > 900) { // 90 seconds max
            clearInterval(detectionInterval);
            console.log('⏰ Maximum scan time reached');
            statusTitle.textContent = 'Scan Timeout';
            statusDescription.textContent = 'Please try again';
            
            setTimeout(() => {
                stopFaceID();
            }, 3000);
        }
        
    }, 100); // Check every 100ms
}

function simulateFaceDetection(context, width, height) {
    // Always detect a face after some attempts to ensure it works
    // This simulates real face detection behavior
    
    try {
        // Get image data
        const imageData = context.getImageData(0, 0, width, height);
        const data = imageData.data;
        
        // Check multiple regions for better detection
        const centerX = Math.floor(width / 2);
        const centerY = Math.floor(height / 2);
        const detectionRadius = 150;
        
        let skinPixels = 0;
        let totalPixels = 0;
        let brightness = 0;
        
        // Sample pixels in center region (face area)
        for (let x = centerX - detectionRadius; x < centerX + detectionRadius; x += 3) {
            for (let y = centerY - detectionRadius; y < centerY + detectionRadius; y += 3) {
                if (x >= 0 && x < width && y >= 0 && y < height) {
                    const index = (y * width + x) * 4;
                    const r = data[index];
                    const g = data[index + 1];
                    const b = data[index + 2];
                    
                    // Calculate brightness
                    const pixelBrightness = (r + g + b) / 3;
                    brightness += pixelBrightness;
                    
                    // Very lenient skin tone detection
                    if (
                        (r > 50 && g > 20 && b > 10) &&
                        (r >= g && r >= b) &&
                        (Math.abs(r - g) > 5 && Math.abs(r - g) < 100) &&
                        (pixelBrightness > 20 && pixelBrightness < 230)
                    ) {
                        skinPixels++;
                    }
                    totalPixels++;
                }
            }
        }
        
        // Calculate average brightness
        if (totalPixels > 0) {
            brightness = brightness / totalPixels;
        }
        
        // Check if there's enough light and skin-like pixels
        const skinRatio = skinPixels / totalPixels;
        const hasGoodLighting = brightness > 30 && brightness < 200;
        
        console.log(`🎯 Detection metrics: Skin ratio: ${(skinRatio * 100).toFixed(1)}%, Brightness: ${brightness.toFixed(1)}, Good lighting: ${hasGoodLighting}`);
        
        // Very lenient detection criteria - should detect most of the time
        const isFaceDetected = (
            skinRatio > 0.05 && // Only 5% skin pixels needed
            hasGoodLighting && // Good lighting condition
            totalPixels > 50 // Enough pixels sampled
        );
        
        // If no face detected, but there's some activity, detect anyway after some time
        if (!isFaceDetected && hasGoodLighting && totalPixels > 100) {
            console.log('🎯 No clear face detected, but detecting anyway for better UX');
            return true;
        }
        
        return isFaceDetected;
        
    } catch (error) {
        console.error('❌ Face detection error:', error);
        // Return true on error to ensure the scanner continues working
        return true;
    }
}

function startScanningProcess() {
    console.log('🔄 Starting scanning process...');
    
    const statusTitle = document.getElementById('status-title');
    const statusDescription = document.getElementById('status-description');
    const progressSteps = document.querySelectorAll('.step');
    let scanStep = 1;
    
    const scanSteps = [
        { title: 'Scanning...', desc: 'Analyzing facial features', step: 1 },
        { title: 'Processing...', desc: 'Extracting biometric data', step: 2 },
        { title: 'Matching...', desc: 'Comparing with stored data', step: 3 },
        { title: 'Verifying...', desc: 'Final authentication', step: 4 }
    ];
    
    const stepInterval = setInterval(() => {
        if (scanStep <= 4) {
            const currentStep = scanSteps[scanStep - 1];
            statusTitle.textContent = currentStep.title;
            statusDescription.textContent = currentStep.desc;
            updateProgressStep(scanStep, progressSteps);
            scanStep++;
        } else {
            clearInterval(stepInterval);
        }
    }, 2000); // Change step every 2 seconds
}

function stopFaceID() {
    console.log('👤 Stopping Face ID scanner...');
    const overlay = document.getElementById('faceid-overlay');
    const video = document.getElementById('camera-video');
    
    // Stop camera stream
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
    
    // Clear video source
    video.srcObject = null;
    
    // Hide overlay
    overlay.classList.remove('active');
    
    console.log('✅ Face ID scanner stopped');
}

async function switchCamera() {
    console.log('🔄 Switching camera...');
    
    // Stop current stream
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    
    // Toggle camera
    currentCamera = currentCamera === 'user' ? 'environment' : 'user';
    
    try {
        // Request new camera
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: currentCamera,
                width: { ideal: 640 },
                height: { ideal: 480 }
            },
            audio: false
        });
        
        // Update video source
        const video = document.getElementById('camera-video');
        video.srcObject = stream;
        
        console.log('✅ Camera switched to:', currentCamera);
        
    } catch (error) {
        console.error('❌ Camera switch failed:', error);
        showNotification('Failed to switch camera', 'error');
    }
}

function captureFace() {
    console.log('📸 Capturing face...');
    
    // Simulate capture effect
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    const context = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw current frame
    context.drawImage(video, 0, 0);
    
    // Flash effect
    video.style.opacity = '0.3';
    setTimeout(() => {
        video.style.opacity = '1';
    }, 200);
    
    // Start manual scanning process
    const statusTitle = document.getElementById('status-title');
    const statusDescription = document.getElementById('status-description');
    
    statusTitle.textContent = 'Face Captured';
    statusDescription.textContent = 'Processing authentication...';
    
    // Start scanning process manually
    startScanningProcess();
    
    console.log('✅ Face captured and processing started');
}

function completeFaceID() {
    console.log('✅ Face ID authentication successful!');
    
    const statusTitle = document.getElementById('status-title');
    const statusDescription = document.getElementById('status-description');
    const statusIcon = document.querySelector('.icon-scanning');
    const progressFill = document.querySelector('.progress-fill');
    
    statusTitle.textContent = 'Authentication Successful';
    statusDescription.textContent = 'Welcome back!';
    progressFill.style.width = '100%';
    
    // Change status icon to success
    statusIcon.style.borderColor = 'var(--success)';
    statusIcon.style.borderTopColor = 'transparent';
    statusIcon.style.animation = 'none';
    statusIcon.innerHTML = '✓';
    statusIcon.style.color = 'var(--success)';
    statusIcon.style.fontSize = '1.2rem';
    statusIcon.style.border = 'none';
    
    // Show success message
    showNotification('Face ID authentication successful!', 'success');
    
    // Simulate haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
    
    // Wait longer before redirecting
    setTimeout(() => {
        stopFaceID();
        if (window.screenManager) {
            window.screenManager.showScreen('home-screen');
        } else {
            // Fallback - use same logic as handleLogin function
            const screens = document.querySelectorAll('.screen');
            screens.forEach(screen => screen.classList.remove('active'));
            const homeScreen = document.getElementById('home-screen');
            if (homeScreen) {
                homeScreen.classList.add('active');
            }
        }
    }, 3000);
}

function updateProgressStep(activeStep, steps) {
    steps.forEach((step, index) => {
        if (index < activeStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function startSimulationMode() {
    console.log('🎭 Starting simulation mode...');
    
    // Add simulation text overlay
    const cameraContainer = document.querySelector('.camera-container-premium');
    const simulationText = document.createElement('div');
    simulationText.className = 'simulation-text';
    simulationText.innerHTML = `
        <div class="sim-icon">👤</div>
        <div class="sim-message">Face ID Simulation Mode</div>
        <div class="sim-subtitle">Click "Capture" to simulate authentication</div>
    `;
    
    // Add simulation styles
    Object.assign(simulationText.style, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: 'white',
        zIndex: '10',
        pointerEvents: 'none'
    });
    
    cameraContainer.appendChild(simulationText);
    
    // Update status
    const statusTitle = document.getElementById('status-title');
    const statusDescription = document.getElementById('status-description');
    statusTitle.textContent = 'Simulation Mode';
    statusDescription.textContent = 'Camera access not available';
}

// Screen Management
class ScreenManager {
    constructor() {
        this.currentScreen = 'splash-screen';
        this.splashTimeout = null;
        this.init();
    }

    init() {
        // Auto transition from splash to login after 3 seconds
        this.splashTimeout = setTimeout(() => {
            this.showScreen('login-screen');
        }, 3000);

        // Setup form handlers
        this.setupEventListeners();
    }

    showScreen(screenId) {
        // Clear any pending splash timeout
        if (this.splashTimeout) {
            clearTimeout(this.splashTimeout);
            this.splashTimeout = null;
        }

        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => {
            screen.classList.remove('active');
        });

        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
        }
    }

    setupEventListeners() {
        // Login form submission
        const loginForm = document.querySelector('#login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Dispensation form submission
        const dispensationForm = document.querySelector('.dispensation-form');
        if (dispensationForm) {
            dispensationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleDispensationSubmit();
            });
        }
    }

    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username && password) {
            // Simulate login validation
            this.showScreen('home-screen');
            this.showNotification('Login successful! Welcome back! 👋', 'success');
        } else {
            this.showNotification('Please enter username and password', 'error');
        }
    }

    handleDispensationSubmit() {
        // Simulate form submission
        this.closeModal('dispensation-form');
        this.showNotification('Pengajuan dispensasi berhasil dikirim! 🎉', 'success');
        this.showConfetti();
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">✕</button>
        `;

        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? 'var(--success)' : 
                        type === 'error' ? 'var(--error)' : 'var(--accent-emerald)',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
            zIndex: '5000',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            animation: 'slideIn 0.3s ease',
            maxWidth: '300px'
        });

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    showConfetti() {
        // Simple confetti effect
        const colors = ['#FFB800', '#00D09C', '#FF6B6B', '#4ECDC4'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = `fall ${2 + Math.random() * 2}s linear`;

            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }

        // Add fall animation
        if (!document.querySelector('#confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }
}

// Payment System
class PaymentSystem {
    constructor() {
        this.selectedPayment = null;
        this.countdownInterval = null;
        this.init();
    }

    init() {
        // Setup payment method handlers
        this.setupPaymentHandlers();
    }

    setupPaymentHandlers() {
        // Payment method buttons inside main payment modal
        const methodCards = document.querySelectorAll('#payment-modal .method-card');
        methodCards.forEach(card => {
            card.addEventListener('click', () => {
                const method = card.querySelector('span').textContent;
                this.processPayment(method);
            });
        });
    }

    selectPayment(type) {
        this.selectedPayment = type;
        this.closePaymentSheet();
        showPaymentMethods();
        this.startCountdown();
    }

    processPayment(method) {
        if (window.screenManager && typeof window.screenManager.showNotification === 'function') {
            window.screenManager.showNotification(`Memproses pembayaran via ${method}...`, 'info');
        } else if (typeof showNotification === 'function') {
            showNotification(`Memproses pembayaran via ${method}...`, 'info');
        }
        
        // Simulate payment processing
        setTimeout(() => {
            if (window.screenManager && typeof window.screenManager.showNotification === 'function') {
                window.screenManager.showNotification('Pembayaran berhasil! 🎉', 'success');
            } else if (typeof showNotification === 'function') {
                showNotification('Pembayaran berhasil! 🎉', 'success');
            }
            this.closeModal('payment-methods');
            this.showConfetti();
            this.stopCountdown();
        }, 2000);
    }

    startCountdown() {
        let timeLeft = 14 * 60 + 59; // 14:59 in seconds
        const timerElement = document.querySelector('.timer');
        
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }

        this.countdownInterval = setInterval(() => {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            
            if (timerElement) {
                timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }

            if (timeLeft <= 0) {
                this.stopCountdown();
                if (window.screenManager && typeof window.screenManager.showNotification === 'function') {
                    window.screenManager.showNotification('Pembayaran kadaluarsa', 'error');
                } else if (typeof showNotification === 'function') {
                    showNotification('Pembayaran kadaluarsa', 'error');
                }
                this.closeModal('payment-methods');
            }

            timeLeft--;
        }, 1000);
    }

    stopCountdown() {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
    }

    closePaymentSheet() {
        const sheet = document.getElementById('payment-sheet');
        if (sheet) {
            sheet.classList.remove('active');
        }
    }
}

// BUDI AI Chatbot
class BudiChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSampleConversations();
    }

    setupEventListeners() {
        // Chat input
        const chatInput = document.querySelector('.chatbot-input input');
        const sendBtn = document.querySelector('.send-btn');
        const voiceBtn = document.querySelector('.voice-btn');

        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage(chatInput.value);
                    chatInput.value = '';
                }
            });
        }

        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                if (chatInput) {
                    this.sendMessage(chatInput.value);
                    chatInput.value = '';
                }
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => {
                this.startVoiceInput();
            });
        }

        // Quick replies
        const quickReplies = document.querySelectorAll('.quick-reply');
        quickReplies.forEach(reply => {
            reply.addEventListener('click', () => {
                this.sendMessage(reply.textContent);
            });
        });
    }

    loadSampleConversations() {
        const sampleResponses = {
            'cek tagihan saya': 'Total tagihan kamu semester ini Rp 8.700.000. Sudah dibayar Rp 5.200.000, sisa Rp 3.500.000. Deadline masih 12 hari lagi! 📅',
            'dispensation eligible': 'Berdasarkan data akademik kamu, kamu eligible untuk dispensasi IPK ≥3.5! Kamu bisa hemat Rp 700.000. Mau ajukan sekarang? 🎓',
            'extend deadline': 'Kamu bisa extend deadline 7 hari dengan syarat sudah bayar 50%. Status kamu memenuhi syarat. Mau saya bantu proses? ⏰',
            'hello': 'Halo! Saya BUDI, asisten digital kamu. Ada yang bisa saya bantu hari ini? 😊',
            'hai': 'Hai! Senang bisa membantu kamu. Ada pertanyaan tentang tagihan atau dispensasi? 💚'
        };

        this.sampleResponses = sampleResponses;
    }

    sendMessage(text) {
        if (!text.trim()) return;

        // Add user message
        this.addMessage(text, 'user');

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate bot response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(text);
            this.addMessage(response, 'bot');
        }, 1000 + Math.random() * 1000);
    }

    addMessage(text, sender) {
        const messagesContainer = document.querySelector('.chatbot-messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.textContent = text;

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        this.messages.push({ text, sender, timestamp: new Date() });
    }

    generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Check for exact matches first
        for (const [key, response] of Object.entries(this.sampleResponses)) {
            if (lowerMessage.includes(key)) {
                return response;
            }
        }

        // Default responses
        const defaultResponses = [
            'Baik, saya akan bantu kamu dengan itu. Bisa jelaskan lebih detail? 🤔',
            'Pertanyaan yang bagus! Mari saya bantu cari solusinya 💡',
            'Saya mengerti. Ada hal lain yang bisa saya bantu? 😊',
            'Oke, saya bantu proseskan. Tunggu sebentar ya ⏳'
        ];

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    showTypingIndicator() {
        const messagesContainer = document.querySelector('.chatbot-messages');
        if (!messagesContainer) return;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot typing-indicator';
        typingDiv.innerHTML = '<span>Budi sedang mengetik...</span>';
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    startVoiceInput() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();

            recognition.lang = 'id-ID';
            recognition.continuous = false;
            recognition.interimResults = false;

            recognition.onstart = () => {
                this.showNotification('Mulai berbicara...', 'info');
            };

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                const chatInput = document.querySelector('.chatbot-input input');
                if (chatInput) {
                    chatInput.value = transcript;
                    this.sendMessage(transcript);
                    chatInput.value = '';
                }
            };

            recognition.onerror = (event) => {
                this.showNotification('Error: ' + event.error, 'error');
            };

            recognition.start();
        } else {
            this.showNotification('Browser tidak mendukung voice input', 'error');
        }
    }

    toggle() {
        const chatWindow = document.getElementById('chatbot-window');
        if (chatWindow) {
            this.isOpen = !this.isOpen;
            chatWindow.classList.toggle('active', this.isOpen);
        }
    }
}

// Face ID Scanner
class FaceIDScanner {
    constructor() {
        this.isScanning = false;
        this.init();
    }

    init() {
        // Setup face ID handlers
        this.setupHandlers();
    }

    setupHandlers() {
        // Face ID button click
        const faceIdBtn = document.querySelector('.face-id-btn');
        if (faceIdBtn) {
            faceIdBtn.addEventListener('click', () => {
                this.startScanning();
            });
        }
    }

    startScanning() {
        if (this.isScanning) return;

        this.isScanning = true;
        const overlay = document.getElementById('faceid-overlay');
        
        if (overlay) {
            overlay.classList.add('active');
            
            // Simulate scanning process
            setTimeout(() => {
                this.showSuccess();
            }, 1500);
        }
    }

    showSuccess() {
        const overlay = document.getElementById('faceid-overlay');
        const scanner = document.querySelector('.faceid-scanner-premium');
        
        if (scanner) {
            scanner.innerHTML = `
                <div style="
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 100%;
                    text-align: center;
                    padding: 2rem;
                ">
                    <div style="
                        width: 80px;
                        height: 80px;
                        background: linear-gradient(135deg, #00D09C, #00B885);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin-bottom: 1.5rem;
                        animation: successPulse 1s ease-in-out;
                        box-shadow: 0 10px 30px rgba(0, 208, 156, 0.3);
                    ">
                        <span style="color: white; font-size: 2.5rem; font-weight: bold;">✓</span>
                    </div>
                    <h2 style="
                        color: white;
                        margin: 0 0 0.5rem 0;
                        font-size: 1.5rem;
                        font-weight: 600;
                        animation: fadeInUp 0.6s ease-out 0.3s both;
                    ">Authentication Successful</h2>
                    <p style="
                        color: rgba(255, 255, 255, 0.8);
                        margin: 0;
                        font-size: 1rem;
                        animation: fadeInUp 0.6s ease-out 0.5s both;
                    ">Welcome back! Redirecting to dashboard...</p>
                    <div style="
                        margin-top: 2rem;
                        display: flex;
                        gap: 0.5rem;
                        animation: fadeInUp 0.6s ease-out 0.7s both;
                    ">
                        <div style="
                            width: 8px;
                            height: 8px;
                            background: rgba(255, 255, 255, 0.6);
                            border-radius: 50%;
                            animation: loadingDot 1.4s ease-in-out infinite;
                        "></div>
                        <div style="
                            width: 8px;
                            height: 8px;
                            background: rgba(255, 255, 255, 0.6);
                            border-radius: 50%;
                            animation: loadingDot 1.4s ease-in-out infinite 0.2s;
                        "></div>
                        <div style="
                            width: 8px;
                            height: 8px;
                            background: rgba(255, 255, 255, 0.6);
                            border-radius: 50%;
                            animation: loadingDot 1.4s ease-in-out infinite 0.4s;
                        "></div>
                    </div>
                </div>
                <style>
                    @keyframes successPulse {
                        0% { transform: scale(0); opacity: 0; }
                        50% { transform: scale(1.1); }
                        100% { transform: scale(1); opacity: 1; }
                    }
                    @keyframes fadeInUp {
                        from { 
                            opacity: 0; 
                            transform: translateY(20px); 
                        }
                        to { 
                            opacity: 1; 
                            transform: translateY(0); 
                        }
                    }
                    @keyframes loadingDot {
                        0%, 80%, 100% { 
                            transform: scale(0.8); 
                            opacity: 0.5; 
                        }
                        40% { 
                            transform: scale(1); 
                            opacity: 1; 
                        }
                    }
                </style>
            `;
        }

        setTimeout(() => {
            if (overlay) {
                overlay.classList.remove('active');
            }
            screenManager.showScreen('home-screen');
            this.isScanning = false;
            
            // Reset scanner
        }, 2500);
    }
}

function closeDispensationForm() {
    screenManager.closeModal('dispensation-form');
}

// Global Functions
function showPaymentOptions() {
    const sheet = document.getElementById('payment-sheet');
    if (sheet) {
        sheet.classList.add('active');
    }
}

function closePaymentSheet() {
    paymentSystem.closePaymentSheet();
}

function showDispensationForm() {
    const modal = document.getElementById('dispensation-form');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeDispensationForm() {
    screenManager.closeModal('dispensation-form');
}

function showPaymentMethods() {
    const modal = document.getElementById('payment-methods');
    if (modal) {
        modal.classList.add('active');
    }
}

function closePaymentMethods() {
    screenManager.closeModal('payment-methods');
    paymentSystem.stopCountdown();
}

function showStatusTracker() {
    const modal = document.getElementById('status-tracker');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeStatusTracker() {
    screenManager.closeModal('status-tracker');
}

function selectPayment(type) {
    paymentSystem.selectPayment(type);
}

function startFaceID() {
    faceIDScanner.startScanning();
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-icon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '👁️‍🗨️';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
    }
}

function toggleChatbot() {
    budiChatbot.toggle();
}

// Payment detail modal helpers
let selectedPaymentChannel = null;

const PAYMENT_CHANNEL_LABELS = {
    qris: { label: 'QRIS', icon: '📱' },
    va: { label: 'Virtual Account', icon: '🏦' },
    gopay: { label: 'GoPay', icon: '💚' },
    ovo: { label: 'OVO', icon: '💜' },
    shopeepay: { label: 'ShopeePay', icon: '🧡' },
    dana: { label: 'DANA', icon: '💙' }
};

function selectPaymentMethod(channelKey) {
    selectedPaymentChannel = channelKey;
    
    // Enable the proceed button
    const proceedBtn = document.getElementById('proceed-btn');
    if (proceedBtn) {
        proceedBtn.disabled = false;
    }
    
    // Update visual selection of cards
    const methodCards = document.querySelectorAll('.method-card');
    methodCards.forEach(card => {
        card.style.transform = 'scale(1)';
        card.style.opacity = '1';
        card.style.boxShadow = '';
    });
    
    const selectedCard = event.target.closest('.method-card');
    if (selectedCard) {
        selectedCard.style.transform = 'scale(1.05)';
        selectedCard.style.opacity = '1';
        selectedCard.style.boxShadow = '0 8px 25px rgba(211, 47, 47, 0.3)';
    }
}

function proceedWithPayment() {
    if (!selectedPaymentChannel) {
        if (typeof showNotification === 'function') {
            showNotification('Pilih metode pembayaran terlebih dahulu', 'error');
        }
        return;
    }
    
    // Check if auto-confirm is enabled
    const autoConfirm = document.getElementById('auto-confirm');
    if (autoConfirm && autoConfirm.checked) {
        // Direct payment processing
        const config = PAYMENT_CHANNEL_LABELS[selectedPaymentChannel] || { label: selectedPaymentChannel };
        
        if (window.paymentSystem && typeof window.paymentSystem.processPayment === 'function') {
            window.paymentSystem.processPayment(config.label);
        } else if (typeof paymentSystem !== 'undefined' && paymentSystem && typeof paymentSystem.processPayment === 'function') {
            paymentSystem.processPayment(config.label);
        } else {
            if (typeof showNotification === 'function') {
                showNotification(`Memproses pembayaran via ${config.label}...`, 'info');
            }
        }
        
        closePaymentMethods();
    } else {
        // Open payment detail modal
        openPaymentDetail(selectedPaymentChannel);
    }
}

function openPaymentDetail(channelKey) {
    selectedPaymentChannel = channelKey;

    const detailModal = document.getElementById('payment-detail-modal');
    const methodsModal = document.getElementById('payment-methods');
    const titleEl = document.getElementById('payment-detail-title');
    const nameEl = document.getElementById('payment-detail-name');
    const iconEl = document.getElementById('payment-detail-icon');
    const chipEl = document.getElementById('payment-detail-method-chip');
    const qrisSection = document.getElementById('qris-section');

    const config = PAYMENT_CHANNEL_LABELS[channelKey] || { label: 'Metode Pembayaran', icon: '💳' };

    if (titleEl) {
        titleEl.textContent = `Konfirmasi ${config.label}`;
    }
    if (nameEl) {
        nameEl.textContent = config.label;
    }
    if (iconEl) {
        iconEl.textContent = config.icon;
    }
    if (chipEl) {
        chipEl.setAttribute('data-channel', channelKey);
    }

    // Toggle QRIS visual section only for QRIS channel
    if (qrisSection) {
        qrisSection.style.display = channelKey === 'qris' ? 'block' : 'none';
    }

    if (methodsModal) {
        methodsModal.classList.remove('active');
    }
    if (detailModal) {
        detailModal.classList.add('active');
    }
}

function closePaymentDetail() {
    const detailModal = document.getElementById('payment-detail-modal');
    if (detailModal) {
        detailModal.classList.remove('active');
    }
}

function confirmPaymentDetail() {
    if (!selectedPaymentChannel) {
        if (typeof showNotification === 'function') {
            showNotification('Pilih metode pembayaran terlebih dahulu', 'error');
        }
        return;
    }

    const config = PAYMENT_CHANNEL_LABELS[selectedPaymentChannel] || { label: selectedPaymentChannel };

    // Trigger underlying payment processing
    if (window.paymentSystem && typeof window.paymentSystem.processPayment === 'function') {
        window.paymentSystem.processPayment(config.label);
    } else if (typeof paymentSystem !== 'undefined' && paymentSystem && typeof paymentSystem.processPayment === 'function') {
        paymentSystem.processPayment(config.label);
    } else {
        if (typeof showNotification === 'function') {
            showNotification(`Memproses pembayaran via ${config.label}...`, 'info');
        }
    }

    closePaymentDetail();
}

// Initialize App
let screenManager, paymentSystem, budiChatbot, faceIDScanner;

document.addEventListener('DOMContentLoaded', () => {
    console.log('🔧 DOM Content Loaded - starting initialization...');
    
    // Debug: Check if modal exists
    const dueDateModal = document.getElementById('due-date-modal');
    console.log('🔧 Due date modal found:', !!dueDateModal);
    
    // Debug: Check if splash screen exists
    const splashScreen = document.getElementById('splash-screen');
    console.log('🔧 Splash screen found:', !!splashScreen);
    console.log('🔧 Splash screen classes:', splashScreen ? splashScreen.className : 'N/A');
    
    screenManager = new ScreenManager();
    paymentSystem = new PaymentSystem();
    budiChatbot = new BudiChatbot();
    faceIDScanner = new FaceIDScanner();

    // Add haptic feedback simulation
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.classList.contains('action-card')) {
            // Simulate haptic feedback
            if (navigator.vibrate) {
                navigator.vibrate(10);
            }
        }
    });

    // Setup modal close on backdrop click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Setup bottom sheet close on backdrop click
    document.querySelectorAll('.bottom-sheet').forEach(sheet => {
        sheet.addEventListener('click', (e) => {
            if (e.target === sheet) {
                sheet.classList.remove('active');
            }
        });
    });

    // Setup due date modal close on backdrop click
    if (dueDateModal) {
        dueDateModal.addEventListener('click', (e) => {
            if (e.target === dueDateModal) {
                closeDueDateModal();
            }
        });
    }

    // Setup navigation menu close on backdrop click
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        const navBackdrop = navMenu.querySelector('.nav-backdrop');
        if (navBackdrop) {
            navBackdrop.addEventListener('click', (e) => {
                if (e.target === navBackdrop) {
                    closeMenu();
                }
            });
        }
    }

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenu();
            closeDueDateModal();
            closeNotificationCenter();
        }
    });

    // Setup notification filters
    setupNotificationFilters();

    // Setup notification center close on backdrop click
    const notificationCenter = document.getElementById('notification-center');
    if (notificationCenter) {
        const notificationBackdrop = notificationCenter.querySelector('.notification-backdrop');
        if (notificationBackdrop) {
            notificationBackdrop.addEventListener('click', (e) => {
                if (e.target === notificationBackdrop) {
                    closeNotificationCenter();
                }
            });
        }
    }

    // Mark notification as read on click
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.addEventListener('click', () => {
            if (item.classList.contains('unread')) {
                item.classList.remove('unread');
                
                // Update badge count
                const badge = document.querySelector('.notification-badge');
                if (badge) {
                    const currentCount = parseInt(badge.textContent) || 0;
                    const newCount = Math.max(0, currentCount - 1);
                    badge.textContent = newCount;
                    if (newCount === 0) {
                        badge.style.display = 'none';
                    }
                }
            }
        });
    });

    console.log('🚀 BOLOS App initialized successfully!');
    console.log('💰 Bayar Online Langsung Selesai');
});

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Performance monitoring
window.addEventListener('load', () => {
    if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`⚡ App loaded in ${loadTime}ms`);
    }
});
