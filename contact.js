// ========================================
// CONTACT FORM HANDLING
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const thankYouMessage = document.getElementById('thankYouMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

// ========================================
// FORM SUBMIT HANDLER
// ========================================

function handleFormSubmit(e) {
    e.preventDefault(); // Prevent page reload

    // Get form data
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    // Validate form (basic validation)
    if (!validateForm(name, email, message)) {
        return;
    }

    // Show thank you message
    showThankYouMessage();

    // Optional: Log form data (in production, you would send this to a server)
    console.log('Form submitted:', {
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
    });

    // Reset form after a delay
    setTimeout(() => {
        e.target.reset();
    }, 500);

    // Hide thank you message after 5 seconds
    setTimeout(() => {
        hideThankYouMessage();
    }, 5000);
}

// ========================================
// FORM VALIDATION
// ========================================

function validateForm(name, email, message) {
    // Check if required fields are filled
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }

    // Validate message length
    if (message.length < 10) {
        alert('Please provide a more detailed message (at least 10 characters).');
        return false;
    }

    return true;
}

// ========================================
// SHOW/HIDE THANK YOU MESSAGE
// ========================================

function showThankYouMessage() {
    const thankYouMessage = document.getElementById('thankYouMessage');
    if (thankYouMessage) {
        thankYouMessage.classList.add('show');
        
        // Scroll to thank you message
        thankYouMessage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }
}

function hideThankYouMessage() {
    const thankYouMessage = document.getElementById('thankYouMessage');
    if (thankYouMessage) {
        thankYouMessage.classList.remove('show');
    }
}

// ========================================
// REAL-TIME FORM VALIDATION (OPTIONAL)
// ========================================

// Add real-time validation for email field
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#e5e7eb';
        }
    });

    emailInput.addEventListener('input', function() {
        this.style.borderColor = '#e5e7eb';
    });
}

// ========================================
// CHARACTER COUNTER FOR MESSAGE (OPTIONAL)
// ========================================

const messageTextarea = document.getElementById('message');
if (messageTextarea) {
    // Create character counter element
    const charCounter = document.createElement('div');
    charCounter.style.fontSize = '0.85rem';
    charCounter.style.color = '#6b7280';
    charCounter.style.marginTop = '0.5rem';
    charCounter.style.textAlign = 'right';
    
    // Insert after textarea
    const formGroup = messageTextarea.closest('.form-group');
    if (formGroup) {
        formGroup.appendChild(charCounter);
    }

    // Update character count
    messageTextarea.addEventListener('input', function() {
        const count = this.value.length;
        charCounter.textContent = `${count} characters`;
        
        if (count < 10) {
            charCounter.style.color = '#ef4444';
        } else {
            charCounter.style.color = '#10b981';
        }
    });
}

// ========================================
// ACCESSIBILITY ENHANCEMENTS
// ========================================

// Add ARIA live region for form feedback
const contactFormSection = document.querySelector('.contact-form-section');
if (contactFormSection) {
    const ariaLiveRegion = document.createElement('div');
    ariaLiveRegion.setAttribute('role', 'status');
    ariaLiveRegion.setAttribute('aria-live', 'polite');
    ariaLiveRegion.setAttribute('aria-atomic', 'true');
    ariaLiveRegion.style.position = 'absolute';
    ariaLiveRegion.style.left = '-10000px';
    ariaLiveRegion.style.width = '1px';
    ariaLiveRegion.style.height = '1px';
    ariaLiveRegion.style.overflow = 'hidden';
    contactFormSection.appendChild(ariaLiveRegion);

    // Update ARIA live region when thank you message is shown
    const originalShowThankYou = showThankYouMessage;
    showThankYouMessage = function() {
        originalShowThankYou();
        ariaLiveRegion.textContent = 'Your message has been sent successfully. We will get back to you soon.';
        setTimeout(() => {
            ariaLiveRegion.textContent = '';
        }, 5000);
    };
}

// ========================================
// PREVENT MULTIPLE SUBMISSIONS
// ========================================

let isSubmitting = false;

const originalHandleFormSubmit = handleFormSubmit;
handleFormSubmit = function(e) {
    if (isSubmitting) {
        e.preventDefault();
        return;
    }

    isSubmitting = true;
    const submitButton = e.target.querySelector('.submit-button');
    
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
    }

    originalHandleFormSubmit.call(this, e);

    setTimeout(() => {
        isSubmitting = false;
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
        }
    }, 2000);
};

// ========================================
// SMOOTH SCROLL TO FORM ON ERROR
// ========================================

const originalValidateForm = validateForm;
validateForm = function(name, email, message) {
    const result = originalValidateForm(name, email, message);
    
    if (!result) {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }
    }
    
    return result;
};