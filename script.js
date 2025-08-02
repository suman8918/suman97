document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.querySelector('.hero-section');
    const music = document.getElementById('background-music');
    const muteButton = document.getElementById('mute-button');

    // --- Confetti Generation ---
    const confettiColors = ['#FFD700', '#FF6B6B', '#82E0AA', '#73C2FB'];
    const totalConfetti = 50;

    for (let i = 0; i < totalConfetti; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = Math.random() * -100 + 'vh';
        confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.animationDuration = (Math.random() * 5 + 5) + 's'; // 5 to 10 seconds
        confetti.style.animationDelay = Math.random() * 5 + 's';
        heroSection.prepend(confetti);
    }

    // --- Audio Controls ---
    let isMuted = false;
    music.volume = 0.3; // Start with a soft volume

    muteButton.addEventListener('click', () => {
        isMuted = !isMuted;
        music.muted = isMuted;
        muteButton.textContent = isMuted ? 'Unmute' : 'Mute';
    });

    // A small fix for browsers that block autoplay
    document.body.addEventListener('click', () => {
        if (music.paused) {
            music.play();
        }
    }, { once: true });

});