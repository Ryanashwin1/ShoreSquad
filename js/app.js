/**
 * ShoreSquad - Main Application JavaScript
 * Handles interactivity, performance optimization, and user engagement
 * 
 * METRIC UNITS STANDARD:
 * - All measurements: pixels (px), rem units, meters (m), kilometers (km)
 * - Temperature: Celsius (°C)
 * - Distance: kilometers (km) or meters (m)
 * - Speed: kilometers per hour (km/h)
 * - Coordinates: decimal degrees (latitude/longitude)
 */

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', initializeApp);

/**
 * Initialize the application on DOM load
 */
function initializeApp() {
    setupMenuToggle();
    setupScrollSpyNavigation();
    setupButtonInteractions();
    setupPerformanceOptimizations();
    setupAccessibilityFeatures();
    loadEventData();
    initializeWeatherIntegration();
}

// ===========================
// MOBILE MENU TOGGLE
// ===========================

/**
 * Setup mobile menu hamburger functionality
 */
function setupMenuToggle() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (!menuToggle) return;

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        nav.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', nav.classList.contains('active'));
    });

    // Close menu when link clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !nav.contains(e.target)) {
            nav.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ===========================
// SCROLL SPY NAVIGATION
// ===========================

/**
 * Highlight navigation items based on current scroll position
 */
function setupScrollSpyNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => {
        observer.observe(section);
    });
}

// ===========================
// BUTTON INTERACTIONS
// ===========================

/**
 * Setup CTA and interactive button handlers
 */
function setupButtonInteractions() {
    // Get Started button
    const getStartedBtn = document.getElementById('getStartedBtn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            scrollToSection('events');
            showNotification('Ready to join? Browse upcoming cleanups!');
        });
    }

    // Join Event buttons
    const joinButtons = document.querySelectorAll('.join-button');
    joinButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            handleEventJoin(button);
        });
    });
}

/**
 * Handle event join action
 */
function handleEventJoin(button) {
    const eventCard = button.closest('.event-card');
    const eventTitle = eventCard.querySelector('h3')?.textContent || 'this event';
    
    button.disabled = true;
    button.textContent = 'Joined! ✓';
    button.style.backgroundColor = 'var(--gray-medium)';
    
    showNotification(`You've joined ${eventTitle}! 🌊`);
    
    // Simulate data persistence (would connect to backend)
    const eventData = {
        title: eventTitle,
        joinedAt: new Date().toISOString(),
        status: 'joined'
    };
    
    storeEventLocally(eventData);
    
    // Revert button after delay
    setTimeout(() => {
        button.disabled = false;
        button.textContent = 'Joined! ✓';
    }, 3000);
}

/**
 * Scroll to a section smoothly
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===========================
// NOTIFICATIONS
// ===========================

/**
 * Show a notification toast to the user
 */
function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.textContent = message;
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', 'polite');
    
    // Styling (injected via JS for demo purposes)
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--primary-teal);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// ===========================
// LOCAL STORAGE MANAGEMENT
// ===========================

/**
 * Store event data in local storage
 */
function storeEventLocally(eventData) {
    try {
        const events = JSON.parse(localStorage.getItem('shoresquad_events') || '[]');
        events.push(eventData);
        localStorage.setItem('shoresquad_events', JSON.stringify(events));
    } catch (error) {
        console.warn('Could not store event data:', error);
    }
}

/**
 * Retrieve stored events from local storage
 */
function getStoredEvents() {
    try {
        return JSON.parse(localStorage.getItem('shoresquad_events') || '[]');
    } catch (error) {
        console.warn('Could not retrieve stored events:', error);
        return [];
    }
}

/**
 * Clear all stored events
 */
function clearStoredEvents() {
    try {
        localStorage.removeItem('shoresquad_events');
    } catch (error) {
        console.warn('Could not clear stored events:', error);
    }
}

// ===========================
// WEATHER INTEGRATION PLACEHOLDER
// ===========================

/**
 * Initialize weather feature (placeholder for API integration)
 */
function initializeWeatherIntegration() {
    const weatherGrid = document.getElementById('weatherGrid');
    if (!weatherGrid) return;

    // Placeholder for real weather API (e.g., OpenWeatherMap, WeatherAPI)
    // Example structure for future implementation:
    /*
    const apiKey = 'your_weather_api_key';
    const location = 'San Diego, CA';
    
    fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`)
        .then(response => response.json())
        .then(data => updateWeatherDisplay(data))
        .catch(error => console.error('Weather API error:', error));
    */
}

/**
 * Update weather display with real data
 * Expected weatherData fields: temp (°C), humidity (%), wind_speed (km/h), uv_index, etc.
 */
function updateWeatherDisplay(weatherData) {
    const weatherGrid = document.getElementById('weatherGrid');
    // Implementation would parse weatherData and update DOM
    // Note: All temperatures must be in Celsius, speeds in km/h, distances in km/m
    console.log('Weather data ready for integration (metric units):', weatherData);
}

// ===========================
// EVENT DATA MANAGEMENT
// ===========================

/**
 * Load mock event data (would be replaced with API call)
 */
function loadEventData() {
    // This would typically fetch from a backend API
    const mockEvents = [
        {
            id: 1,
            title: 'Surfer\'s Paradise Beach Cleanup',
            date: 'DEC 15',
            location: 'San Diego, CA',
            time: '2:00 PM',
            participants: 15,
            spotsLeft: 3
        },
        {
            id: 2,
            title: 'Coastal Community Sweep',
            date: 'DEC 22',
            location: 'Santa Monica, CA',
            time: '10:00 AM',
            participants: 22,
            spotsLeft: -1 // Unlimited spots
        }
    ];
    
    return mockEvents;
}

// ===========================
// PERFORMANCE OPTIMIZATIONS
// ===========================

/**
 * Setup performance optimizations
 */
function setupPerformanceOptimizations() {
    // Lazy load images when they come into view
    observeLazyLoad();
    
    // Debounce scroll events for smooth performance
    setupDebouncedResize();
    
    // Preload critical resources
    preloadCriticalAssets();
}

/**
 * Lazy load images using Intersection Observer
 */
function observeLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });
    
    images.forEach(img => imageObserver.observe(img));
}

/**
 * Debounce resize events for better performance
 */
function setupDebouncedResize() {
    let resizeTimer;
    
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Handle resize logic here
            console.log('Window resized');
        }, 250);
    });
}

/**
 * Preload critical assets
 */
function preloadCriticalAssets() {
    // Preload fonts and critical resources
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'font';
    link.href = 'css/styles.css';
    link.type = 'text/css';
    document.head.appendChild(link);
}

// ===========================
// ACCESSIBILITY FEATURES
// ===========================

/**
 * Setup accessibility enhancements
 */
function setupAccessibilityFeatures() {
    // Announce dynamic content changes to screen readers
    setupAriaLive();
    
    // Handle keyboard navigation
    setupKeyboardNavigation();
    
    // Add skip links if needed
    setupSkipLinks();
}

/**
 * Setup aria-live regions for screen reader announcements
 */
function setupAriaLive() {
    // Create aria-live region for notifications
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
}

/**
 * Handle keyboard navigation improvements
 */
function setupKeyboardNavigation() {
    // Allow Enter key to activate buttons
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
            // Could enhance specific keyboard interactions here
        }
    });
}

/**
 * Setup skip navigation links
 */
function setupSkipLinks() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary-teal);
        color: white;
        padding: 8px;
        border-radius: 0 0 4px 0;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

/**
 * Check browser support for key features
 */
function checkBrowserSupport() {
    const support = {
        localStorage: typeof localStorage !== 'undefined',
        intersectionObserver: 'IntersectionObserver' in window,
        fetch: 'fetch' in window,
        css3: CSS.supports('display', 'grid')
    };
    
    console.log('Browser Support:', support);
    return support;
}

/**
 * Handle errors gracefully
 */
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Could send error to logging service
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // Could send error to logging service
});

// ===========================
// INITIALIZATION CHECK
// ===========================

// Verify browser support on load
checkBrowserSupport();

// Log app initialization
console.log('🌊 ShoreSquad app initialized successfully!');
