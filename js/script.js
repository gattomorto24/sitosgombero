// script.js - Functionality improvements for STR Sgomberi website

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    }
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    if (mobileMenuClose && mobileMenu) {
        mobileMenuClose.addEventListener('click', toggleMobileMenu);
    }

    // Dropdown menu toggles
    const dropdownBtns = document.querySelectorAll('.dropdown-btn');
    
    dropdownBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdown = this.closest('.dropdown');
            if (dropdown) {
                dropdown.classList.toggle('active');
            }
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.active').forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });

    // Populate comuni grids
    const comuni = [
        'Acireale', 'Adrano', 'Belpasso', 'Biancavilla', 'Bronte', 'Caltagirone', 
        'Catania', 'Giarre', 'Gravina di Catania', 'Mascalucia', 'Misterbianco', 
        'Paternò', 'Randazzo', 'Riposto', 'San Giovanni la Punta', 'Tremestieri Etneo',
        'Valverde', 'Viagrande', 'Zafferana Etnea', 'Aci Castello', 'Aci Sant\'Antonio',
        'Acitrezza', 'Camporotondo Etneo', 'Castiglione di Sicilia', 'Fiumefreddo di Sicilia',
        'Linguaglossa', 'Maletto', 'Maniace', 'Mascali', 'Mazzarrone', 'Milo',
        'Mirabella Imbaccari', 'Motta Sant\'Anastasia', 'Nicolosi', 'Pedara', 'Piedimonte Etneo',
        'Ragalna', 'Roccella Valdemone', 'Santa Venerina', 'Sant\'Alfio', 'Trecastagni'
    ];

    function populateComuniGrid(gridId) {
        const grid = document.getElementById(gridId);
        if (!grid) return;

        comuni.forEach(comune => {
            const link = document.createElement('a');
            link.href = `tel:3497500613`;
            link.className = 'comune-link';
            link.textContent = comune;
            link.title = `Sgombero gratis ${comune} - Chiama 3497500613`;
            grid.appendChild(link);
        });
    }

    populateComuniGrid('comuni-grid');
    populateComuniGrid('comuni-grid-mobile');

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation for images
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
    });

    // Particles animation (simple version)
    const particlesContainer = document.getElementById('particles-container');
    
    if (particlesContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // Form validation for any future forms (placeholder)
    // Add more interactive features as needed

    // FAQ toggle functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const toggle = this.querySelector('.faq-toggle');
            
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                toggle.textContent = '+';
            } else {
                answer.style.display = 'block';
                toggle.textContent = '-';
            }
        });
    });
});