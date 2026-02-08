// ============================================
// LED DISPLAY MANUFACTURING WEBSITE
// JavaScript for Interactivity and Animations
// ============================================

// ============================================
// GLOBAL VARIABLES AND INITIALIZATION
// ============================================

let isScrolling = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// ============================================
// MAIN INITIALIZATION FUNCTION
// ============================================

function initializeWebsite() {
    initMobileMenu();
    initScrollAnimations();
    initNavHighlighting();
    initFormValidation();
    initDisplayPreview();
    lazyLoadImages();
    console.log('Website initialized successfully');
}

    // Initialize EmailJS
    emailjs.init({
        publicKey: 'pk_live_3f87fb61a0c7a1c64c6a3bb8a0d8f9e2'
    });
// ============================================
// MOBILE MENU
// ============================================

function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-container') && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ============================================
// NAVIGATION HIGHLIGHTING
// ============================================

function initNavHighlighting() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// ============================================
// QUOTE MODAL
// ============================================

function openQuoteModal(productName = '') {
    const modal = document.getElementById('quoteModal');
    const productSelect = document.getElementById('quoteProduct');
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Pre-select product if provided
    if (productName && productSelect) {
        const options = Array.from(productSelect.options);
        const matchingOption = options.find(option => option.value === productName);
        if (matchingOption) {
            productSelect.value = productName;
        }
    }
}

function closeQuoteModal() {
    const modal = document.getElementById('quoteModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeQuoteModal();
    }
});

// ============================================
// FORM VALIDATION AND SUBMISSION
// ============================================

function initFormValidation() {
    const quoteForm = document.getElementById('quoteForm');
    const contactForm = document.getElementById('contactForm');
    
    if (quoteForm) {
        quoteForm.addEventListener('submit', handleQuoteFormSubmit);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
}

function handleQuoteFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('quoteName').value,
        company: document.getElementById('quoteCompany').value,
        shopName: document.getElementById('quoteShopName').value,
        productName: document.getElementById('quoteProductName').value,
        phone: document.getElementById('quotePhone').value,
        email: document.getElementById('quoteEmail').value,
        product: document.getElementById('quoteProduct').value,
        size: document.getElementById('quoteSize').value,
        location: document.getElementById('quoteLocation').value,
        message: document.getElementById('quoteMessage').value,
        timestamp: new Date().toISOString()
    };
    
    // Validate form data
    if (!validateFormData(formData, 'quote')) {
        return;
    }
    
    // Log to console for demo purposes
    console.log('Quote Request Submitted:', formData);
    
    // In production, this would send data to backend API
    // Example: await fetch('/api/quote-requests', { method: 'POST', body: JSON.stringify(formData) });
    
    // Show success message
    showSuccessMessage('Quote request submitted successfully!');
    
    // Reset and close form
    e.target.reset();
    closeQuoteModal();
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('contactName').value,
        phone: document.getElementById('contactPhone').value,
        email: document.getElementById('contactEmail').value,
        message: document.getElementById('contactMessage').value,
        timestamp: new Date().toISOString()
    };
    
    // Validate form data
    if (!validateFormData(formData, 'contact')) {
        return;
    }
    
    // Log to console for demo purposes
    console.log('Contact Form Submitted:', formData);
    
    // In production, this would send data to backend API
    // Example: await fetch('/api/contact-messages', { method: 'POST', body: JSON.stringify(formData) });
    
    // Show success message
    showSuccessMessage('Message sent successfully! We will contact you soon.');
    
    // Reset form
    e.target.reset();
}

function validateFormData(data, formType) {
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        showErrorMessage('Please enter a valid name (minimum 2 characters)');
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showErrorMessage('Please enter a valid email address');
        return false;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    if (!data.phone || !phoneRegex.test(data.phone)) {
        showErrorMessage('Please enter a valid phone number (minimum 10 digits)');
        return false;
    }
    
    // Quote form specific validation
    if (formType === 'quote') {
        if (!data.company || data.company.trim().length < 2) {
            showErrorMessage('Please enter a valid company name');
            return false;
        }
        
        if (!data.shopName || data.shopName.trim().length < 2) {
            showErrorMessage('Please enter a valid shop/store name for display');
            return false;
        }
        
        if (!data.productName || data.productName.trim().length < 2) {
            showErrorMessage('Please enter a product name or message to display');
            return false;
        }
        
        if (!data.product) {
            showErrorMessage('Please select a product type');
            return false;
        }
        
        if (!data.location || data.location.trim().length < 2) {
            showErrorMessage('Please enter installation location');
            return false;
        }
    }
    
    // Contact form specific validation
    if (formType === 'contact') {
        if (!data.message || data.message.trim().length < 10) {
            showErrorMessage('Please enter a message (minimum 10 characters)');
            return false;
        }
    }
    
    return true;
}

function showErrorMessage(message) {
    alert(message); // In production, use a custom modal or toast notification
}

function showSuccessMessage(message) {
    const successElement = document.getElementById('successMessage');
    const messageText = successElement.querySelector('p');
    
    if (messageText) {
        messageText.textContent = message;
    }
    
    successElement.classList.add('active');
    
    setTimeout(() => {
        successElement.classList.remove('active');
    }, 4000);
}

function initDisplayPreview() {
    // Get all input elements
    const shopInput = document.getElementById('previewShopName');
    const productInput = document.getElementById('previewProductName');
    const line2Input = document.getElementById('previewLine2');
    const line3Input = document.getElementById('previewLine3');
    const animationSelect = document.getElementById('textAnimation');
    const shopColorSelect = document.getElementById('shopColor');
    const productColorSelect = document.getElementById('productColor');
    const fontStyleSelect = document.getElementById('fontStyle');
    const languageSelect = document.getElementById('language');
    
    // Get display elements
    const previewDisplay = document.getElementById('previewDisplay');
    const shopText = document.getElementById('previewShopText');
    const productText = document.getElementById('previewProductText');
    const line2Text = document.getElementById('previewLine2Text');
    const line3Text = document.getElementById('previewLine3Text');
    
    if (!shopInput) return;
    
    // All animation class names for cleanup (80+ animations)
    const animationClasses = [
        'animation-scroll-left', 'animation-scroll-right', 'animation-scroll-fast', 'animation-scroll-slow',
        'animation-bounce', 'animation-bounce-fast', 'animation-slide-in', 'animation-slide-out',
        'animation-updown', 'animation-side-to-side', 'animation-elastic',
        'animation-fade', 'animation-fade-slow', 'animation-flash', 'animation-pulse',
        'animation-dim-bright', 'animation-strobe',
        'animation-wave', 'animation-ripple', 'animation-wiggle', 'animation-shake',
        'animation-rotate', 'animation-zoom-in-out', 'animation-scale-pulse', 'animation-flip', 'animation-skew',
        // Rainbow effects (12)
        'animation-rainbow', 'animation-rainbow-fast', 'animation-rainbow-slow', 'animation-rainbow-pulse',
        'animation-rainbow-wave', 'animation-rainbow-neon', 'animation-rainbow-electric', 'animation-rainbow-fire',
        'animation-rainbow-plasma', 'animation-rainbow-strobe', 'animation-rainbow-glow', 'animation-rainbow-matrix',
        // LED/Neon effects (8)
        'animation-neon-glow', 'animation-neon-flicker', 'animation-neon-strobe', 'animation-neon-chase',
        'animation-led-flicker', 'animation-led-pulse', 'animation-led-blink', 'animation-led-breathe',
        // Digital/Tech effects (5)
        'animation-matrix', 'animation-typewriter', 'animation-glitch', 'animation-circuit', 'animation-digital-flip',
        'animation-scan-lines', 'animation-pixelate', 'animation-glitch-intense',
        // Spotlight & Light (6)
        'animation-spotlight', 'animation-spotlight-fast', 'animation-shadow-dance', 'animation-laser',
        'animation-moonlight', 'animation-strobe-light',
        // Retro/Vintage (5)
        'animation-arcade', 'animation-old-film', 'animation-vhs-glitch', 'animation-crt-scan', 'animation-vintage-flash',
        // Natural effects (5)
        'animation-fire', 'animation-lightning', 'animation-water', 'animation-wind', 'animation-sparkle',
        // Advanced combinations (8)
        'animation-bounce-spin', 'animation-pulse-rotate', 'animation-flash-zoom', 'animation-fade-scroll',
        'animation-rainbow-spin', 'animation-glitch-flash', 'animation-neon-bounce', 'animation-matrix-pulse',
        // Circumference/Orbit Animations (10)
        'animation-circumference-clockwise', 'animation-circumference-counter', 'animation-circumference-spiral',
        'animation-circumference-spiral-out', 'animation-circumference-zigzag', 'animation-circumference-figure8',
        'animation-circumference-bounce-orbit', 'animation-circumference-wave-orbit', 'animation-circumference-fast',
        'animation-circumference-slow'
    ];
    
    // Function to update preview
    function updatePreview() {
        try {
        // Update text content
        shopText.textContent = shopInput.value || 'Your Shop Name';
        productText.textContent = productInput.value || 'Product Message';
        line2Text.textContent = line2Input.value;
        line3Text.textContent = line3Input.value;
        
        // Remove all animation classes from text elements and preview container
        animationClasses.forEach(animClass => {
            shopText.classList.remove(animClass);
            productText.classList.remove(animClass);
            line2Text.classList.remove(animClass);
            line3Text.classList.remove(animClass);
            previewDisplay.classList.remove(animClass);
        });
        
        // Add animation class if not 'none'
        if (animationSelect && animationSelect.value !== 'none') {
            const animClass = 'animation-' + animationSelect.value;
            if (animationClasses.includes(animClass)) {
                // Circumference animations are applied to the preview container (orbit behavior)
                if (animationSelect.value.startsWith('circumference')) {
                    previewDisplay.classList.add(animClass);
                } else {
                    shopText.classList.add(animClass);
                    productText.classList.add(animClass);
                    line2Text.classList.add(animClass);
                    line3Text.classList.add(animClass);
                }
            }
        }
        
        // Remove all color classes
        const colorClasses = ['led-green', 'led-cyan', 'led-red', 'led-yellow', 'led-magenta', 'led-white'];
        colorClasses.forEach(colorClass => {
            shopText.classList.remove(colorClass);
            productText.classList.remove(colorClass);
            line2Text.classList.remove(colorClass);
            line3Text.classList.remove(colorClass);
        });
        
        // Apply shop color
        if (shopColorSelect.value === 'led-green') shopText.classList.add('led-green');
        else if (shopColorSelect.value === 'led-cyan') shopText.classList.add('led-cyan');
        else if (shopColorSelect.value === 'led-red') shopText.classList.add('led-red');
        else if (shopColorSelect.value === 'led-yellow') shopText.classList.add('led-yellow');
        else if (shopColorSelect.value === 'led-magenta') shopText.classList.add('led-magenta');
        else if (shopColorSelect.value === 'led-white') shopText.classList.add('led-white');
        
        // Apply product color to all message lines
        const productColorClass = productColorSelect.value;
        productText.classList.add(productColorClass);
        line2Text.classList.add(productColorClass);
        line3Text.classList.add(productColorClass);
        
        // Remove all font classes
        const fontClasses = ['font-orbitron', 'font-rajdhani', 'font-courier', 'font-digital'];
        fontClasses.forEach(fontClass => {
            shopText.classList.remove(fontClass);
            productText.classList.remove(fontClass);
            line2Text.classList.remove(fontClass);
            line3Text.classList.remove(fontClass);
        });
        
        // Apply font style
        const fontClass = 'font-' + fontStyleSelect.value;
        shopText.classList.add(fontClass);
        productText.classList.add(fontClass);
        line2Text.classList.add(fontClass);
        line3Text.classList.add(fontClass);
        
        // Update display size
        updateDisplaySize();
        
        // Update preview display border color based on shop color
        previewDisplay.style.borderColor = shopColorSelect.value === 'led-cyan' ? '#00ccff' : 
                                          shopColorSelect.value === 'led-red' ? '#ff0066' :
                                          shopColorSelect.value === 'led-yellow' ? '#ffdd00' :
                                          shopColorSelect.value === 'led-magenta' ? '#ff00ff' :
                                          shopColorSelect.value === 'led-white' ? '#ffffff' :
                                          '#00ff88';
        } catch (err) {
            console.error('updatePreview error:', err);
            ensurePreviewDebug();
            updatePreviewDebug('Preview error: ' + (err && err.message ? err.message : String(err)));
        }
    }
    
    // Function to update display size (no longer used - size option removed)
    function updateDisplaySize() {
        // Display size option has been removed from the UI
        return;
    }

    // Debug overlay helpers
    function ensurePreviewDebug() {
        if (!previewDisplay) return;
        let dbg = previewDisplay.querySelector('.preview-debug-overlay');
        if (!dbg) {
            dbg = document.createElement('div');
            dbg.className = 'preview-debug-overlay';
            dbg.style.position = 'absolute';
            dbg.style.right = '8px';
            dbg.style.top = '8px';
            dbg.style.background = 'rgba(0,0,0,0.6)';
            dbg.style.color = '#fff';
            dbg.style.padding = '6px 8px';
            dbg.style.fontSize = '12px';
            dbg.style.borderRadius = '4px';
            dbg.style.zIndex = '9999';
            dbg.style.pointerEvents = 'none';
            previewDisplay.appendChild(dbg);
        }
        return dbg;
    }

    function updatePreviewDebug(text) {
        const dbg = ensurePreviewDebug();
        if (dbg) dbg.textContent = text;
    }

    // Update height on window resize so fallback stays correct
    window.addEventListener('resize', debounce(() => {
        updateDisplaySize();
    }, 100));
    
    // Add event listeners
    shopInput.addEventListener('input', updatePreview);
    productInput.addEventListener('input', updatePreview);
    line2Input.addEventListener('input', updatePreview);
    line3Input.addEventListener('input', updatePreview);
    animationSelect.addEventListener('change', updatePreview);
    shopColorSelect.addEventListener('change', updatePreview);
    productColorSelect.addEventListener('change', updatePreview);
    fontStyleSelect.addEventListener('change', updatePreview);
    languageSelect.addEventListener('change', updatePreview);
    
    // Initialize preview
    updatePreview();
}

// ============================================
// BACKEND INTEGRATION STRUCTURE
// ============================================

/*
FUTURE BACKEND INTEGRATION GUIDE:

1. DATABASE SCHEMA:

-- Quote Requests Table
CREATE TABLE quote_requests (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    product VARCHAR(255) NOT NULL,
    size VARCHAR(100),
    location VARCHAR(255) NOT NULL,
    message TEXT,
    status ENUM('pending', 'contacted', 'quoted', 'closed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contact Messages Table
CREATE TABLE contact_messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('unread', 'read', 'responded') DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

2. API ENDPOINTS:

POST /api/quote-requests
- Receives quote form data
- Validates and sanitizes input
- Stores in database
- Sends email notification to sales team
- Returns success/error response

POST /api/contact-messages
- Receives contact form data
- Validates and sanitizes input
- Stores in database
- Sends email notification
- Returns success/error response

GET /api/admin/quote-requests
- Retrieves all quote requests (with pagination)
- Supports filtering by status, date range
- Requires admin authentication

GET /api/admin/quote-requests/:id
- Retrieves single quote request
- Requires admin authentication

PUT /api/admin/quote-requests/:id
- Updates quote request status
- Requires admin authentication

DELETE /api/admin/quote-requests/:id
- Deletes quote request
- Requires admin authentication

3. ADMIN PANEL FEATURES:

- Dashboard with statistics (total requests, pending, contacted, etc.)
- Quote request management (view, edit, update status, delete)
- Contact message management
- Email template management for automated responses
- User management for admin access
- Export functionality (CSV, Excel)
- Search and filter capabilities

4. IMPLEMENTATION EXAMPLE (Node.js/Express):

const express = require('express');
const router = express.Router();

router.post('/api/quote-requests', async (req, res) => {
    try {
        const { name, company, phone, email, product, size, location, message } = req.body;
        
        // Validate input
        if (!name || !company || !phone || !email || !product || !location) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        
        // Insert into database
        const result = await db.query(
            'INSERT INTO quote_requests (name, company, phone, email, product, size, location, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [name, company, phone, email, product, size, location, message]
        );
        
        // Send email notification
        await sendEmailNotification({
            to: 'sales@ledvibe.in',
            subject: 'New Quote Request',
            data: req.body
        });
        
        res.json({ success: true, id: result.insertId });
    } catch (error) {
        console.error('Error processing quote request:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

5. FRONTEND INTEGRATION:

Replace console.log with actual fetch calls:

async function handleQuoteFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        // ... collect form data
    };
    
    try {
        const response = await fetch('/api/quote-requests', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showSuccessMessage('Quote request submitted successfully!');
            e.target.reset();
            closeQuoteModal();
        } else {
            showErrorMessage(result.error || 'Failed to submit request');
        }
    } catch (error) {
        console.error('Error:', error);
        showErrorMessage('Network error. Please try again.');
    }
}

6. SECURITY CONSIDERATIONS:

- Implement CSRF protection
- Sanitize all user inputs to prevent SQL injection
- Use prepared statements for database queries
- Implement rate limiting to prevent abuse
- Add CAPTCHA for spam protection
- Use HTTPS for all communications
- Implement proper authentication for admin panel
- Store passwords using bcrypt or similar hashing
- Validate and sanitize file uploads (if added)

*/

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format phone number for display
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return phone;
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// Sanitize user input
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Lazy loading for images (if added)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c ledvibe ', 'background: #00ff88; color: #0a0a0a; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Custom LED Display Solutions ', 'background: #1a1a1a; color: #00ff88; font-size: 14px; padding: 5px;');
console.log('%c Website developed with industrial precision ', 'color: #808080; font-size: 12px;');