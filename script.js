// Animation des cercles de compétences (Expertise)
const circles = document.querySelectorAll('.skill-circle canvas');

circles.forEach(canvas => {
    const ctx = canvas.getContext('2d');
    let percent = 0;
    const targetPercent = 85; // Ajustez selon le niveau

    function drawCircle() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Cercle de fond
        ctx.beginPath();
        ctx.arc(40, 40, 35, 0, Math.PI * 2);
        ctx.strokeStyle = '#334c48';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Cercle animé
        ctx.beginPath();
        ctx.arc(40, 40, 35, -Math.PI / 2, (-Math.PI / 2) + (Math.PI * 2 * (percent / 100)));
        ctx.strokeStyle = '#e8ccbf';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (percent < targetPercent) {
            percent++;
            requestAnimationFrame(drawCircle);
        }
    }
    drawCircle();
});

// Interaction de couleur sur la section Profile
const profileSection = document.querySelector('.profile-section');
profileSection.addEventListener('mouseenter', () => {
    profileSection.style.transition = 'background-color 0.5s ease';
    profileSection.style.backgroundColor = '#dcb4a3';
});
profileSection.addEventListener('mouseleave', () => {
    profileSection.style.backgroundColor = '#e8ccbf';
});