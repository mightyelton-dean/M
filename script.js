// JavaScript for the Romantic Proposal Website

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Hide all sections except landing
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        if (!section.classList.contains('landing-section')) {
            section.style.display = 'none';
        }
    });
    
    // Add extra floating hearts dynamically
    addFloatingHearts();
    
    // Add twinkle effect to background
    createTwinkleStars();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Function to start the journey
function startJourney() {
    playTransitionSound();
    
    // Hide landing section with animation
    const landingSection = document.getElementById('landing');
    landingSection.style.transform = 'translateY(-100px)';
    landingSection.style.opacity = '0';
    
    setTimeout(() => {
        landingSection.style.display = 'none';
        
        // Show journey section with animation
        const journeySection = document.getElementById('journey');
        journeySection.style.display = 'flex';
        
        setTimeout(() => {
            journeySection.classList.add('active');
            animateMemoryCards();
        }, 100);
        
    }, 800);
}

// Function to show feelings section
function showFeelings() {
    playTransitionSound();
    
    // Hide journey section
    const journeySection = document.getElementById('journey');
    journeySection.style.transform = 'translateY(-100px)';
    journeySection.style.opacity = '0';
    
    setTimeout(() => {
        journeySection.style.display = 'none';
        
        // Show feelings section
        const feelingsSection = document.getElementById('feelings');
        feelingsSection.style.display = 'flex';
        
        setTimeout(() => {
            feelingsSection.classList.add('active');
            animateFeelings();
        }, 100);
        
    }, 800);
}

// Function to show the big question
function showQuestion() {
    playTransitionSound();
    
    // Hide feelings section
    const feelingsSection = document.getElementById('feelings');
    feelingsSection.style.transform = 'translateY(-100px)';
    feelingsSection.style.opacity = '0';
    
    setTimeout(() => {
        feelingsSection.style.display = 'none';
        
        // Show question section
        const questionSection = document.getElementById('question');
        questionSection.style.display = 'flex';
        
        setTimeout(() => {
            questionSection.classList.add('active');
            animateQuestion();
        }, 100);
        
    }, 800);
}

// Function to handle YES response
function showYesResponse() {
    playCelebrationSound();
    
    // Send YES response to WhatsApp
    sendToWhatsApp('YES! 🥳💕 She said YES! I am now her girlfriend! 🎉');
    
    // Create celebration effect
    createFireworks();
    
    // Hide question section
    const questionSection = document.getElementById('question');
    questionSection.style.transform = 'scale(0.8)';
    questionSection.style.opacity = '0';
    
    setTimeout(() => {
        questionSection.style.display = 'none';
        
        // Show yes response section
        const yesSection = document.getElementById('yesResponse');
        yesSection.style.display = 'flex';
        
        setTimeout(() => {
            yesSection.classList.add('active');
            triggerCelebration();
        }, 100);
        
    }, 800);
}

// Function to handle NO response
function showNoResponse() {
    playUnderstandingSound();
    
    // Send NO response to WhatsApp
    sendToWhatsApp('She said "Not Yet..." 💙 But I understand and respect her feelings. Maybe in the future! 😊');
    
    // Hide question section
    const questionSection = document.getElementById('question');
    questionSection.style.transform = 'translateY(50px)';
    questionSection.style.opacity = '0';
    
    setTimeout(() => {
        questionSection.style.display = 'none';
        
        // Show no response section
        const noSection = document.getElementById('noResponse');
        noSection.style.display = 'flex';
        
        setTimeout(() => {
            noSection.classList.add('active');
        }, 100);
        
    }, 800);
}

// Function to restart the journey
function restartJourney() {
    // Hide all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
        section.style.transform = '';
        section.style.opacity = '';
    });
    
    // Reset and show landing section
    setTimeout(() => {
        const landingSection = document.getElementById('landing');
        landingSection.style.display = 'flex';
        landingSection.classList.add('active');
        
        // Refresh floating hearts
        addFloatingHearts();
    }, 500);
}

// Animation functions
function animateMemoryCards() {
    const cards = document.querySelectorAll('.memory-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'cardSlideIn 0.8s ease forwards';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

function animateFeelings() {
    const feelings = document.querySelectorAll('.feeling-item');
    feelings.forEach((feeling, index) => {
        setTimeout(() => {
            feeling.style.animation = 'pulseGlow 3s infinite ease-in-out';
            feeling.style.transform = 'scale(1)';
        }, index * 300);
    });
}

function animateQuestion() {
    const question = document.querySelector('.big-question');
    question.style.animation = 'questionPulse 2s ease-in-out infinite';
    
    // Animate answer buttons
    const buttons = document.querySelectorAll('.answer-buttons button');
    buttons.forEach((button, index) => {
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.style.opacity = '1';
        }, index * 200);
    });
}

function triggerCelebration() {
    // Create multiple celebration effects
    createConfetti();
    createFloatingHearts();
    showCelebrationFireworks();
    
    // Animate celebration emojis
    const emojis = document.querySelectorAll('.celebration-emojis span');
    emojis.forEach((emoji, index) => {
        setTimeout(() => {
            emoji.style.animation = 'emojiDance 1s ease-in-out infinite alternate';
        }, index * 100);
    });
}

// Effects functions
function addFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;
    
    // Clear existing hearts
    container.innerHTML = '';
    
    const heartSymbols = ['💕', '💖', '💝', '💗', '💓', '💘', '💞'];
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.animationDuration = (5 + Math.random() * 3) + 's';
        container.appendChild(heart);
    }
}

function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    if (!confettiContainer) return;
    
    const colors = ['#ff6b9d', '#ffd700', '#ff69b4', '#00ff7f', '#87ceeb', '#ff1744', '#9c27b0'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function createFireworks() {
    // Create firework effect with CSS
    const fireworksContainer = document.createElement('div');
    fireworksContainer.style.position = 'fixed';
    fireworksContainer.style.top = '0';
    fireworksContainer.style.left = '0';
    fireworksContainer.style.width = '100%';
    fireworksContainer.style.height = '100%';
    fireworksContainer.style.pointerEvents = 'none';
    fireworksContainer.style.zIndex = '1000';
    
    document.body.appendChild(fireworksContainer);
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createSingleFirework(fireworksContainer);
        }, i * 500);
    }
    
    // Remove fireworks container after animations
    setTimeout(() => {
        fireworksContainer.remove();
    }, 3000);
}

function createSingleFirework(container) {
    const firework = document.createElement('div');
    firework.style.position = 'absolute';
    firework.style.left = Math.random() * 100 + '%';
    firework.style.top = Math.random() * 50 + '%';
    firework.style.width = '4px';
    firework.style.height = '4px';
    firework.style.background = '#ffd700';
    firework.style.borderRadius = '50%';
    firework.style.boxShadow = '0 0 20px #ffd700';
    
    container.appendChild(firework);
    
    // Animate firework explosion
    setTimeout(() => {
        const particles = 12;
        for (let i = 0; i < particles; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = '0';
            particle.style.top = '0';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = '#ff69b4';
            particle.style.borderRadius = '50%';
            particle.style.transform = `rotate(${i * 30}deg) translateY(-50px)`;
            particle.style.animation = 'sparkle 1s ease-out forwards';
            
            firework.appendChild(particle);
        }
    }, 200);
}

function createFloatingHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.style.position = 'fixed';
    heartsContainer.style.bottom = '0';
    heartsContainer.style.left = '0';
    heartsContainer.style.width = '100%';
    heartsContainer.style.height = '100%';
    heartsContainer.style.pointerEvents = 'none';
    heartsContainer.style.zIndex = '999';
    
    document.body.appendChild(heartsContainer);
    
    const heartSymbols = ['💕', '💖', '💝', '💗', '💓', '💘', '💞', '❤️', '💋'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.fontSize = (1.5 + Math.random()) + 'rem';
            heart.style.animation = 'floatUpCelebration 4s ease-out forwards';
            heart.style.opacity = '0.8';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 100);
    }
    
    setTimeout(() => {
        heartsContainer.remove();
    }, 6000);
}

function showCelebrationFireworks() {
    // Add CSS animation for celebration fireworks
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle {
            0% {
                opacity: 1;
                transform: rotate(0deg) translateY(0);
            }
            100% {
                opacity: 0;
                transform: rotate(360deg) translateY(-100px);
            }
        }
        
        @keyframes floatUpCelebration {
            0% {
                bottom: -50px;
                opacity: 0;
                transform: rotate(0deg);
            }
            20% {
                opacity: 0.8;
            }
            80% {
                opacity: 0.8;
            }
            100% {
                bottom: 110vh;
                opacity: 0;
                transform: rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}

function createTwinkleStars() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;
    
    // Add additional twinkling stars
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = '2px';
        star.style.height = '2px';
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.animation = `twinkle ${2 + Math.random() * 3}s infinite ease-in-out alternate`;
        star.style.animationDelay = Math.random() * 3 + 's';
        
        starsContainer.appendChild(star);
    }
    
    // Add twinkle animation if not exists
    if (!document.querySelector('#twinkle-style')) {
        const style = document.createElement('style');
        style.id = 'twinkle-style';
        style.textContent = `
            @keyframes twinkle {
                0% { opacity: 0.3; transform: scale(1); }
                100% { opacity: 1; transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Sound effect functions (using Web Audio API for subtle audio feedback)
function playTransitionSound() {
    // Create a subtle transition sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        console.log('Audio context not supported');
    }
}

function playCelebrationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a celebration chord
        const frequencies = [523.25, 659.25, 783.99]; // C, E, G
        
        frequencies.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime + index * 0.1);
            oscillator.stop(audioContext.currentTime + 0.5 + index * 0.1);
        });
    } catch (e) {
        console.log('Audio context not supported');
    }
}

function playUnderstandingSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(330, audioContext.currentTime + 0.3);
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.08, audioContext.currentTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        console.log('Audio context not supported');
    }
}

// Add keyboard navigation
document.addEventListener('keydown', function(event) {
    const currentSection = document.querySelector('section.active');
    if (!currentSection) return;
    
    switch(event.key) {
        case 'Enter':
            const visibleButton = currentSection.querySelector('button:not(.hidden)');
            if (visibleButton) visibleButton.click();
            break;
        case 'Escape':
            if (currentSection.id !== 'landing') {
                restartJourney();
            }
            break;
    }
});

// Add mouse particle trail effect
let mouseTrail = [];
document.addEventListener('mousemove', function(e) {
    mouseTrail.push({
        x: e.clientX,
        y: e.clientY,
        time: Date.now()
    });
    
    // Keep only recent trail points
    mouseTrail = mouseTrail.filter(point => Date.now() - point.time < 1000);
    
    // Create heart particle occasionally
    if (Math.random() < 0.1) {
        createMouseParticle(e.clientX, e.clientY);
    }
});

function createMouseParticle(x, y) {
    const particle = document.createElement('div');
    particle.textContent = '💕';
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.pointerEvents = 'none';
    particle.style.fontSize = '12px';
    particle.style.zIndex = '9999';
    particle.style.animation = 'particleFade 1s ease-out forwards';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 1000);
}

// Add particle fade animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFade {
        0% {
            opacity: 0.8;
            transform: translateY(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-30px) rotate(180deg);
        }
    }
`;
document.head.appendChild(particleStyle);

// WhatsApp Integration Function
function sendToWhatsApp(message) {
    // Your WhatsApp phone number (Nigeria +234)
    const yourPhoneNumber = '2347031476914'; // Your actual number
    
    // Create the WhatsApp message URL
    const whatsappURL = `https://wa.me/${yourPhoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Small delay to let the user see their choice first
    setTimeout(() => {
        // Try to open WhatsApp
        try {
            window.open(whatsappURL, '_blank');
        } catch (error) {
            // Fallback: copy message to clipboard if WhatsApp fails
            copyToClipboard(message);
            showNotification('Response copied to clipboard! Please paste it in WhatsApp.');
        }
    }, 2000); // 2 second delay
}

// Fallback function to copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Message copied to clipboard');
    }).catch(() => {
        // Even older fallback
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    });
}

// Show notification to user
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.background = 'rgba(0, 0, 0, 0.8)';
    notification.style.color = 'white';
    notification.style.padding = '1rem';
    notification.style.borderRadius = '10px';
    notification.style.zIndex = '10000';
    notification.style.fontSize = '14px';
    notification.style.maxWidth = '300px';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Add resize listener for responsive updates
window.addEventListener('resize', function() {
    // Refresh floating elements on resize
    if (window.innerWidth <= 768) {
        // Mobile optimizations
        const hearts = document.querySelectorAll('.heart');
        hearts.forEach(heart => {
            heart.style.fontSize = '1.5rem';
        });
    }
});
