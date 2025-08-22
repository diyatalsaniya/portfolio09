// Loading screen functionality
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Create particles for background effect
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 8) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// 3D Mouse Movement Effect
document.addEventListener('mousemove', (e) => {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const profileContainer = document.querySelector('.profile-container');
    
    if (hero && heroContent && profileContainer) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const rotateX = (mouseY - 0.5) * 10;
        const rotateY = (mouseX - 0.5) * 10;
        
        heroContent.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        profileContainer.style.transform = `perspective(1000px) rotateX(${-rotateX * 0.5}deg) rotateY(${-rotateY * 0.5}deg)`;
    }
});

// Advanced Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Add different animation classes based on element type
            if (element.classList.contains('service-card')) {
                element.classList.add('scale-in');
            } else if (element.classList.contains('project-card')) {
                element.classList.add('slide-in-left');
            } else if (element.classList.contains('tech-item')) {
                element.classList.add('slide-in-right');
            } else if (element.classList.contains('contact-item')) {
                element.classList.add('fade-in-up');
            } else {
                element.classList.add('fade-in-up');
            }
        }
    });
}, observerOptions);

// Observe all sections and cards for animation
document.querySelectorAll('section, .service-card, .project-card, .tech-item, .contact-item').forEach(element => {
    observer.observe(element);
});

// Skill bars animation with enhanced effects and percentage indicators
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            const percentageElement = entry.target.parentElement.previousElementSibling.querySelector('.skill-percentage');
            
            // Reset width and add glow effect
            entry.target.style.width = '0%';
            entry.target.style.boxShadow = '0 0 15px rgba(17, 63, 103, 0.6)';
            
            // Animate percentage text
            if (percentageElement) {
                const percentage = percentageElement.textContent;
                percentageElement.style.transform = 'scale(1.2)';
                percentageElement.style.color = '#ffffff';
                percentageElement.style.background = 'linear-gradient(135deg, #113F67 0%, #34699A 100%)';
            }
            
            setTimeout(() => {
                entry.target.style.width = width;
                entry.target.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
            }, 200);
            
            // Remove glow and reset percentage after animation
            setTimeout(() => {
                entry.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.2)';
                if (percentageElement) {
                    percentageElement.style.transform = 'scale(1)';
                    percentageElement.style.color = '#ffffff';
                    percentageElement.style.background = 'linear-gradient(135deg, #113F67 0%, #34699A 100%)';
                }
            }, 1500);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// Enhanced skill category hover effects
document.querySelectorAll('.skill-category').forEach(category => {
    category.addEventListener('mouseenter', () => {
        const percentageElements = category.querySelectorAll('.skill-percentage');
        percentageElements.forEach(element => {
            element.style.transform = 'scale(1.1)';
            element.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.3)';
        });
    });
    
    category.addEventListener('mouseleave', () => {
        const percentageElements = category.querySelectorAll('.skill-percentage');
        percentageElements.forEach(element => {
            element.style.transform = 'scale(1)';
            element.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.2)';
        });
    });
});

// Premium Glass Contact Section
document.addEventListener('DOMContentLoaded', () => {
    // Subtle form field focus effects
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateY(0px)';
        });
    });
});

// Enhanced typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Add cursor blink effect
            element.innerHTML += '<span class="cursor">|</span>';
        }
    }
    
    type();
}

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});

// Advanced parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const floatingObjects = document.querySelectorAll('.floating-object');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
        
        // Parallax effect for floating objects
        floatingObjects.forEach((obj, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = scrolled * speed * -0.1;
            obj.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.1}deg)`;
        });
    }
});

// 3D Card Tilt Effect for Service and Project Cards
document.querySelectorAll('.service-card, .project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
});

// Premium Glass Effect for Contact Items
document.querySelectorAll('.contact-item, .contact-form').forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.transform = 'translateY(-8px)';
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'translateY(0px)';
    });
});

// Form submission handling with enhanced feedback
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Client-side validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Length validation
        if (message.length < 10) {
            showNotification('Message must be at least 10 characters', 'error');
            return;
        }
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.transform = 'scale(0.95)';
        
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, message })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showNotification(data.message || 'Message sent successfully!', 'success');
                contactForm.reset();
            } else {
                const errorMessage = data.errors ? 
                    data.errors.map(err => err.msg).join(', ') : 
                    data.message || 'Failed to send message';
                showNotification(errorMessage, 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showNotification('Network error. Please check your connection and try again.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.transform = 'scale(1)';
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'error' ? 'background: #e74c3c;' : 'background: #27ae60;'}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Enhanced hover effects for tech items
document.querySelectorAll('.tech-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px) scale(1.05) translateZ(10px) rotateX(5deg)';
        item.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1) translateZ(0) rotateX(0deg)';
        item.style.boxShadow = 'none';
    });
});

// Contact form input focus effects
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02) translateZ(10px)';
        input.style.borderColor = '#6A89A7';
        input.style.boxShadow = '0 0 20px rgba(106, 137, 167, 0.3)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1) translateZ(0)';
        input.style.borderColor = '#e1e8ed';
        input.style.boxShadow = 'none';
    });
});

// Scroll-triggered animations for section titles
const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'title-slide-in 1s ease-out forwards';
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.section-title').forEach(title => {
    titleObserver.observe(title);
});

// Floating objects interaction
document.querySelectorAll('.floating-object').forEach((obj, index) => {
    obj.addEventListener('mouseenter', () => {
        obj.style.transform = 'scale(1.2) rotate(180deg)';
        obj.style.background = 'rgba(255, 255, 255, 0.3)';
    });
    
    obj.addEventListener('mouseleave', () => {
        obj.style.transform = 'scale(1) rotate(0deg)';
        obj.style.background = 'rgba(255, 255, 255, 0.1)';
    });
});

// Add CSS for enhanced animations
const style = document.createElement('style');
style.textContent = `
    .cursor {
        animation: blink 1s infinite;
    }
    
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
    
    .notification {
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    }
    
    .service-card,
    .project-card,
    .tech-item,
    .contact-item {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .form-group {
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .floating-object {
        transition: all 0.3s ease;
        cursor: pointer;
    }
    
    .skill-progress {
        transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
    }
    
    .btn {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .section-title {
        opacity: 0;
        transform: translateY(50px) translateZ(30px);
    }
    
    .section-title.animated {
        animation: title-slide-in 1s ease-out forwards;
    }
`;
document.head.appendChild(style);

// Initialize all animations when page is fully loaded
window.addEventListener('load', () => {
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.section-title').forEach(title => {
            title.classList.add('animated');
        });
    }, 500);
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero, .floating-object');
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
}, 16)); // 60fps
