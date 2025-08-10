document.addEventListener('DOMContentLoaded', function () {
    console.log("Dom entièrement chargé et analysé");

    // Code de l'écran de chargement
    window.addEventListener('load', function () {
        console.log("Fenêtre chargée");
        setTimeout(function () {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
                console.log("Chargement de l'écran caché");
            } else {
                console.log("Élément d'écran de chargement introuvable");
            }
        }, 1000);
    });

    // Code pour le menu mobile
    console.log("Script pour menu mobile initialisé");

    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const nav = document.querySelector('nav');
    const mobileOverlay = document.querySelector('.mobile-overlay');
    const navLinks = document.querySelectorAll('nav ul li a');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function () {
            console.log('Menu du hamburger cliqué');
            nav.classList.add('active');
            mobileOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    } else {
        console.log("mobileMenuToggle introuvable");
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', function () {
            console.log('Close menu clicked');
            nav.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    } else {
        console.log("mobileMenuClose introuvable");
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', function () {
            console.log('Overlay clicked');
            nav.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    } else {
        console.log("mobileOverlay introuvable");
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            console.log('Navigation link clicked:', link.textContent);
            nav.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
});
