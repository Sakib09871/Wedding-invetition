// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Create confetti
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#a29bfe'];

    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.width = confetti.style.height = Math.random() * 10 + 5 + 'px';
        confettiContainer.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }

    setInterval(createConfetti, 200);

    // Surprise button click
    document.getElementById('openSurprise').addEventListener('click', () => {
        document.getElementById('message-section').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
        // Start music after click
        const audio = document.getElementById('birthdaySong');
        audio.play();
        document.getElementById('toggleMusic').textContent = '🔊';
    });

    // Music toggle
    const audio = document.getElementById('birthdaySong');
    const musicBtn = document.getElementById('toggleMusic');

    musicBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            musicBtn.textContent = '🔊';
        } else {
            audio.pause();
            musicBtn.textContent = '🔇';
        }
    });

    // Trigger sparkles when scrolled near bottom
    window.addEventListener('scroll', () => {
        const sparkles = document.querySelectorAll('.sparkle');
        const messageSection = document.getElementById('message-section');
        const rect = messageSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight * 0.8) {
            sparkles.forEach(s => s.style.animationPlayState = 'running');
        }
    });
});