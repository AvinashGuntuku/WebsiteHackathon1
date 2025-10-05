/* ========================================
   LOADER FUNCTIONALITY
   ======================================== */

// Hide loader after page loads and 3 seconds pass
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.classList.add('hidden');
    }, 3000); // 3 seconds delay
});


/* ========================================
   SCROLL ANIMATION OBSERVER
   ======================================== */

// Configuration for Intersection Observer
const observerOptions = {
    threshold: 0.2, // Trigger when 20% of element is visible
    rootMargin: '0px 0px -100px 0px' // Start animation 100px before element enters viewport
};

// Create Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in animation
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// Observe all feature cards
document.querySelectorAll('.feature-card').forEach(element => {
    observer.observe(element);
});


/* ========================================
   DEMO VIDEO INTERACTIONS
   ======================================== */

// Add hover and click interactions to demo videos
document.querySelectorAll('.demo-card').forEach(card => {
    const video = card.querySelector('video');
    
    // Play video on mouse enter
    card.addEventListener('mouseenter', () => {
        video.play();
    });
    
    // Pause and reset video on mouse leave
    card.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
    });

    // Toggle play/pause on click
    card.addEventListener('click', () => {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    });
});


/* ========================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ======================================== */

// Enable smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


/* ========================================
   PARALLAX EFFECT FOR HERO SECTION
   ======================================== */

// Create parallax scrolling effect on hero video
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVideo = document.querySelector('#hero video');
    
    if (heroVideo) {
        // Move video at half the scroll speed for parallax effect
        heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});


/* ========================================
   OPTIONAL: ANIMATED COUNTER FOR STATS
   ======================================== */

// Function to animate numbers counting up
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps = ~16ms per frame
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observe stat numbers and animate when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const text = statNumber.textContent;
            
            // Extract number from text (e.g., "100+" -> 100)
            const match = text.match(/\d+/);
            if (match) {
                const targetNumber = parseInt(match[0]);
                const suffix = text.replace(/\d+/, ''); // Keep "+", "%", etc.
                
                // Animate the counter
                animateCounter({
                    textContent: ''
                }, targetNumber, 2000);
                
                // Update with animated value
                let current = 0;
                const increment = targetNumber / 120; // 2 seconds at 60fps
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= targetNumber) {
                        statNumber.textContent = targetNumber + suffix;
                        clearInterval(timer);
                    } else {
                        statNumber.textContent = Math.floor(current) + suffix;
                    }
                }, 16);
            }
            
            // Unobserve after animation starts
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe all stat cards
document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});


/* ========================================
   VIDEO ERROR HANDLING
   ======================================== */

// Handle video loading errors gracefully
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('error', (e) => {
        console.warn('Video failed to load:', video.src);
        // Optionally hide the video container or show a placeholder
        video.style.display = 'none';
    });
});


/* ========================================
   PERFORMANCE: REDUCE MOTION FOR ACCESSIBILITY
   ======================================== */

// Respect user's motion preferences
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable animations for users who prefer reduced motion
    document.querySelectorAll('.fade-in, .feature-card').forEach(element => {
        element.style.transition = 'none';
        element.classList.add('visible');
    });
    
    // Disable parallax effect
    window.removeEventListener('scroll', () => {});
}