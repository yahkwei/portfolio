// Portfolio Website JavaScript

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.style.color = '';
            });
            if (navLink) {
                navLink.style.color = '#007bff';
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// Animate skill bars on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-category').forEach(category => {
    observer.observe(category);
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        // Allow form to submit to mailto: link
        // The form will open the user's default email client
        const name = contactForm.querySelector('input[name="name"]').value;
        const email = contactForm.querySelector('input[name="email"]').value;
        
        // Show confirmation
        setTimeout(() => {
            alert(`Thank you for your message, ${name}! Your email client should open shortly. If it doesn't, please email me directly at blakework.w@gmail.com`);
        }, 100);
    });
}

// Fade in animations on scroll
const fadeElements = document.querySelectorAll('.project-card, .timeline-item, .skill-category');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

fadeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeObserver.observe(element);
});

// Add click effect to buttons
document.querySelectorAll('.btn, .project-link, .social-link').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles
const style = document.createElement('style');
style.textContent = `
    .btn, .project-link, .social-link {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Project Modal Functionality
const projectData = {
    atlasai: {
        title: 'AtlasAI',
        description: 'A non-intrusive macro/template-based AI program stored directly in your directory to eliminate data leaks. Privacy-first AI solution that keeps all data local and secure.',
        details: [
            'Stores all data locally in your directory - no cloud storage required',
            'Macro and template-based system for customizable AI behavior',
            'Complete privacy protection - no data leaks or external connections',
            'Lightweight and efficient design for desktop environments',
            'Template system allows for easy customization and expansion'
        ],
        tags: ['AI/ML', 'Python', 'Privacy', 'Desktop Application', 'Local Storage']
    },
    guardtouch: {
        title: 'GuardTouch',
        description: 'Mobile security application that sends email alerts with precise location data if a phone remains unlocked for over 5 minutes. Helps prevent theft and track device location.',
        details: [
            'Automatic email alerts when device is left unlocked for 5+ minutes',
            'GPS location tracking with precise coordinates',
            'Real-time location monitoring and reporting',
            'Email notifications with detailed location information',
            'Helps prevent theft and recover lost devices'
        ],
        tags: ['Mobile', 'Security', 'GPS', 'Email Notifications', 'Location Tracking']
    },
    gvc: {
        title: 'GVC Charity Website',
        description: 'Professional charity website built with modern web technologies. Responsive design optimized for donations and community engagement.',
        details: [
            'Fully responsive design for all devices',
            'Optimized donation system and payment integration',
            'Community engagement features and event listings',
            'Modern UI/UX design for better user experience',
            'Fast loading times and SEO optimization'
        ],
        tags: ['Web', 'HTML/CSS', 'JavaScript', 'Responsive Design', 'Charity']
    },
    games: {
        title: '2D Game Collection',
        description: 'Multiple 2D games including a side-scrolling action game, tower defence mobile game, and a top-down vampire survivors-style game. Built for web, mobile, and desktop platforms.',
        details: [
            'Side-scrolling action game with engaging gameplay mechanics',
            'Tower defence mobile game with strategic elements',
            'Top-down vampire survivors-style game with progression systems',
            'Cross-platform compatibility (web, mobile, desktop)',
            'Optimized performance for smooth gameplay across devices',
            'Note: Games are currently in development and not yet public'
        ],
        tags: ['Game Dev', 'Unity/Godot', 'Multi-platform', '2D Graphics', 'Mobile Games']
    },
    virtualfigure: {
        title: 'Virtual Figure Backend',
        description: 'Backend system for a virtual figure application that enables 3D models to copy and re-enact movements in real-time through camera tracking. Advanced motion capture technology.',
        details: [
            'Real-time motion capture through camera tracking',
            '3D model synchronization with human movements',
            'Advanced backend architecture for low-latency processing',
            'Real-time movement replication and animation',
            'Scalable system design for multiple concurrent users'
        ],
        tags: ['Backend', '3D', 'Motion Capture', 'Real-time', 'Camera Tracking']
    },
    csvconverter: {
        title: 'CSV to YAML Converter',
        description: 'Utility tool for converting CSV files to YAML format. Streamlined data transformation solution for developers and data analysts.',
        details: [
            'Efficient CSV to YAML conversion',
            'Command-line interface for easy integration',
            'Batch processing capabilities',
            'Preserves data structure and formatting',
            'Error handling and validation'
        ],
        tags: ['Python', 'Data Processing', 'CLI Tool', 'File Conversion', 'Utility']
    },
    portfolio: {
        title: 'Portfolio Website',
        description: 'This responsive portfolio website showcasing my projects and skills. Built with modern HTML5, CSS3, and JavaScript with smooth animations and mobile-first design.',
        details: [
            'Fully responsive design for all screen sizes',
            'Smooth animations and transitions',
            'Mobile-first approach for optimal mobile experience',
            'Clean and modern UI/UX design',
            'Fast loading times and optimized performance',
            'Interactive project modals with detailed information',
            'Contact form with email integration'
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Portfolio']
    }
};

// Modal functionality
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal-close');

function openModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;

    modalBody.innerHTML = `
        <h2 class="modal-project-title">${project.title}</h2>
        <p class="modal-project-description">${project.description}</p>
        <div class="modal-project-details">
            <h4>Key Features:</h4>
            <ul>
                ${project.details.map(detail => `<li>${detail}</li>`).join('')}
            </ul>
        </div>
        <div class="modal-project-tags">
            ${project.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('')}
        </div>
    `;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Event listeners for project links
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('project-link')) {
        e.preventDefault();
        const projectId = e.target.getAttribute('data-project');
        if (projectId) {
            openModal(projectId);
        }
    }
});

// Close modal events
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website loaded successfully!');
    
    // Set initial active nav link
    highlightNavigation();
});
