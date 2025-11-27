// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupGameModeButtons();
    setupNavigationEffects();
    setupAdvertisementInteractions();
    setupMobileAppButtons();
    animateElements();
}

// Game Mode Button Functionality
function setupGameModeButtons() {
    const practiceBtn = document.getElementById('practiceBtn');
    const earnBtn = document.getElementById('earnBtn');
    const practiceOptions = document.getElementById('practiceOptions');

    if (practiceBtn) {
        practiceBtn.addEventListener('click', function() {
            // Show practice options with animation
            if (practiceOptions.style.display === 'none' || !practiceOptions.style.display) {
                practiceOptions.style.display = 'block';
                practiceOptions.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Add active state to practice button
                practiceBtn.classList.add('active-mode');
                earnBtn.classList.remove('active-mode');
            } else {
                practiceOptions.style.display = 'none';
                practiceBtn.classList.remove('active-mode');
            }
        });
    }

    if (earnBtn) {
        earnBtn.addEventListener('click', function() {
            // Hide practice options if visible
            if (practiceOptions) {
                practiceOptions.style.display = 'none';
            }
            
            // Add active state to earn button
            earnBtn.classList.add('active-mode');
            practiceBtn.classList.remove('active-mode');
            
            // Show earn mode message or redirect
            showEarnModeDialog();
        });
    }
}

// Show Earn Mode Dialog
function showEarnModeDialog() {
    const dialog = document.createElement('div');
    dialog.className = 'earn-mode-dialog';
    dialog.innerHTML = `
        <div class="dialog-content">
            <h3>🎯 Play for Earn Mode</h3>
            <p>Ready to play for real rewards? This feature is coming soon!</p>
            <div class="dialog-buttons">
                <button class="dialog-btn primary" onclick="closeDialog(this)">Got it!</button>
                <button class="dialog-btn secondary" onclick="closeDialog(this)">Notify me</button>
            </div>
        </div>
    `;
    
    // Add styles for the dialog
    const style = document.createElement('style');
    style.textContent = `
        .earn-mode-dialog {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .dialog-content {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease;
        }
        
        .dialog-content h3 {
            color: #333;
            margin-bottom: 1rem;
            font-size: 1.5rem;
        }
        
        .dialog-content p {
            color: #666;
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }
        
        .dialog-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }
        
        .dialog-btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .dialog-btn.primary {
            background: linear-gradient(45deg, #43e97b, #38f9d7);
            color: white;
        }
        
        .dialog-btn.secondary {
            background: #f0f0f0;
            color: #666;
        }
        
        .dialog-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(dialog);
}

// Close Dialog Function
function closeDialog(button) {
    const dialog = button.closest('.earn-mode-dialog');
    if (dialog) {
        dialog.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            dialog.remove();
        }, 300);
    }
}

// Navigation Effects
function setupNavigationEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
        
        // Handle click events for dummy links
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').endsWith('.html')) {
                e.preventDefault();
                showComingSoonMessage(this.textContent);
            }
        });
    });
}

// Show Coming Soon Message
function showComingSoonMessage(pageName) {
    const message = document.createElement('div');
    message.className = 'coming-soon-message';
    message.innerHTML = `
        <div class="message-content">
            <h4>🚧 ${pageName} - Coming Soon!</h4>
            <p>This page is under development. Stay tuned for updates!</p>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .coming-soon-message {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease, fadeOut 0.5s ease 2.5s;
        }
        
        .message-content h4 {
            margin-bottom: 0.5rem;
            font-size: 1rem;
        }
        
        .message-content p {
            font-size: 0.9rem;
            opacity: 0.9;
            margin: 0;
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(message);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        message.remove();
    }, 3000);
}

// Advertisement Interactions
function setupAdvertisementInteractions() {
    const adButtons = document.querySelectorAll('.ad-btn');
    
    adButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show ad interaction message
            showAdMessage();
        });
    });
}

// Show Advertisement Message
function showAdMessage() {
    const messages = [
        "🎮 Thanks for your interest! Redirecting to offer...",
        "💡 Special deal unlocked! Processing...",
        "🔥 Hot offer activated! Loading details...",
        "⭐ Premium access granted! Please wait..."
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    const notification = document.createElement('div');
    notification.className = 'ad-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <p>${randomMessage}</p>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .ad-notification {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            text-align: center;
            min-width: 300px;
            animation: popIn 0.3s ease;
        }
        
        .notification-content p {
            color: #333;
            font-weight: 500;
            margin-bottom: 1rem;
            font-size: 1.1rem;
        }
        
        .loading-bar {
            width: 100%;
            height: 4px;
            background: #f0f0f0;
            border-radius: 2px;
            overflow: hidden;
        }
        
        .loading-progress {
            height: 100%;
            background: linear-gradient(90deg, #43e97b, #38f9d7);
            width: 0%;
            animation: loadingProgress 2s ease-in-out;
        }
        
        @keyframes popIn {
            from { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
            to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        
        @keyframes loadingProgress {
            from { width: 0%; }
            to { width: 100%; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Mobile App Button Interactions
function setupMobileAppButtons() {
    const appButtons = document.querySelectorAll('.app-btn');
    
    appButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.classList.contains('ios-btn') ? 'iOS' : 'Android';
            showAppDownloadMessage(platform);
        });
    });
}

// Show App Download Message
function showAppDownloadMessage(platform) {
    const message = document.createElement('div');
    message.className = 'app-download-message';
    message.innerHTML = `
        <div class="app-message-content">
            <div class="app-icon">${platform === 'iOS' ? '📱' : '🤖'}</div>
            <h4>Download TRC for ${platform}</h4>
            <p>Our mobile app is currently in development. We'll notify you when it's available!</p>
            <div class="app-message-buttons">
                <button class="app-msg-btn notify" onclick="notifyWhenReady('${platform}')">Notify Me</button>
                <button class="app-msg-btn close" onclick="closeAppMessage(this)">Close</button>
            </div>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .app-download-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.6);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .app-message-content {
            background: white;
            padding: 2.5rem;
            border-radius: 20px;
            text-align: center;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            animation: bounceIn 0.5s ease;
        }
        
        .app-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
        }
        
        .app-message-content h4 {
            color: #333;
            margin-bottom: 1rem;
            font-size: 1.5rem;
        }
        
        .app-message-content p {
            color: #666;
            margin-bottom: 2rem;
            line-height: 1.6;
        }
        
        .app-message-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }
        
        .app-msg-btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .app-msg-btn.notify {
            background: linear-gradient(45deg, #4facfe, #00f2fe);
            color: white;
        }
        
        .app-msg-btn.close {
            background: #f0f0f0;
            color: #666;
        }
        
        .app-msg-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        @keyframes bounceIn {
            0% { transform: scale(0.3); opacity: 0; }
            50% { transform: scale(1.05); }
            70% { transform: scale(0.9); }
            100% { transform: scale(1); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(message);
}

// Notify When Ready Function
function notifyWhenReady(platform) {
    const message = document.createElement('div');
    message.className = 'notify-success';
    message.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✅</div>
            <h4>Notification Set!</h4>
            <p>We'll notify you when TRC for ${platform} is available.</p>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .notify-success {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #43e97b, #38f9d7);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10001;
            animation: slideInRight 0.5s ease, fadeOut 0.5s ease 2.5s;
        }
        
        .success-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .success-icon {
            font-size: 1.2rem;
        }
        
        .success-content h4 {
            margin: 0;
            font-size: 1rem;
        }
        
        .success-content p {
            margin: 0;
            font-size: 0.9rem;
            opacity: 0.9;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(message);
    
    // Close the main app message
    const appMessage = document.querySelector('.app-download-message');
    if (appMessage) {
        appMessage.remove();
    }
    
    // Remove success message after 3 seconds
    setTimeout(() => {
        message.remove();
    }, 3000);
}

// Close App Message Function
function closeAppMessage(button) {
    const message = button.closest('.app-download-message');
    if (message) {
        message.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            message.remove();
        }, 300);
    }
}

// Animate Elements on Scroll
function animateElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll('.ad-section, .game-modes, .footer-ad, .mobile-app-section');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

// Add CSS for fadeInUp animation
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .active-mode {
        background: linear-gradient(135deg, #43e97b, #38f9d7) !important;
        color: white !important;
        transform: translateY(-3px) !important;
        box-shadow: 0 10px 30px rgba(67, 233, 123, 0.3) !important;
    }
    
    .active-mode h4,
    .active-mode p {
        color: white !important;
    }
`;
document.head.appendChild(animationStyle);

// Random Advertisement Rotation
function rotateAds() {
    const ads = [
        {
            title: "🎮 Special Gaming Offer!",
            text: "Get 50% off on Premium Gaming Accessories - Limited Time Only!",
            gradient: "linear-gradient(45deg, #ff6b6b, #ffa726)"
        },
        {
            title: "🚀 Level Up Your Skills!",
            text: "Join our Pro Training Program and become a TRC master!",
            gradient: "linear-gradient(45deg, #667eea, #764ba2)"
        },
        {
            title: "💎 Premium Membership!",
            text: "Unlock exclusive features and tournaments with Premium access!",
            gradient: "linear-gradient(45deg, #43e97b, #38f9d7)"
        },
        {
            title: "🏆 Tournament Alert!",
            text: "Weekly tournaments with amazing prizes - Register now!",
            gradient: "linear-gradient(45deg, #f093fb, #f5576c)"
        }
    ];
    
    const adBanners = document.querySelectorAll('.ad-banner:not(.footer-banner)');
    
    setInterval(() => {
        const randomAd = ads[Math.floor(Math.random() * ads.length)];
        
        adBanners.forEach(banner => {
            const content = banner.querySelector('.ad-content');
            if (content) {
                const h3 = content.querySelector('h3');
                const p = content.querySelector('p');
                
                if (h3 && p) {
                    // Fade out
                    banner.style.opacity = '0.7';
                    
                    setTimeout(() => {
                        h3.textContent = randomAd.title;
                        p.textContent = randomAd.text;
                        banner.style.background = randomAd.gradient;
                        
                        // Fade in
                        banner.style.opacity = '1';
                    }, 300);
                }
            }
        });
    }, 8000); // Rotate every 8 seconds
}

// Initialize ad rotation after page load
setTimeout(rotateAds, 3000);

// Console welcome message
console.log(`
🎨 Welcome to The Room of Colors (TRC)!
🎮 Game modes: Practice & Earn
📱 Mobile app coming soon!
💡 Built with modern web technologies

Happy gaming! 🚀
`);

// Add some interactive Easter eggs
let clickCount = 0;
document.addEventListener('click', function(e) {
    clickCount++;
    
    // Easter egg after 50 clicks
    if (clickCount === 50) {
        const easter = document.createElement('div');
        easter.innerHTML = '🎉 You found the Easter egg! You\'re a true TRC explorer! 🎉';
        easter.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
            color: white;
            padding: 2rem;
            border-radius: 15px;
            font-size: 1.2rem;
            font-weight: bold;
            z-index: 10000;
            animation: bounce 1s infinite;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(easter);
        
        setTimeout(() => {
            easter.remove();
        }, 4000);
        
        clickCount = 0; // Reset counter
    }
});

// Performance monitoring
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`🚀 TRC loaded in ${Math.round(loadTime)}ms`);
    
    // Show loading complete message
    if (loadTime > 1000) {
        console.log('💡 Tip: Consider optimizing images for faster loading!');
    }
});