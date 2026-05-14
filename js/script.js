// Script pour MD BEAUTY
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling pour les liens de navigation
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Animation pour l'annonce
    const announcement = document.querySelector('.announcement');
    setInterval(() => {
        announcement.style.transform = announcement.style.transform === 'scale(1.05)' ? 'scale(1)' : 'scale(1.05)';
    }, 2000);
});