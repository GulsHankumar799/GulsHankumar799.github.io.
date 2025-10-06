// script.js
document.addEventListener('DOMContentLoaded', function() {
    
    // Password Strength Checker
    const passwordInput = document.getElementById('passwordInput');
    const strengthIndicator = document.getElementById('strengthIndicator');
    const strengthText = document.getElementById('strengthText');
    
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            let feedback = '';
            
            // Strength criteria
            if (password.length >= 8) strength += 25;
            if (/[A-Z]/.test(password)) strength += 25;
            if (/[0-9]/.test(password)) strength += 25;
            if (/[^A-Za-z0-9]/.test(password)) strength += 25;
            
            // Update visual indicator
            strengthIndicator.style.width = `${strength}%`;
            
            // Set color and text based on strength
            if (strength === 0) {
                strengthIndicator.style.backgroundColor = '#6c757d';
                feedback = 'Enter a password to check strength';
            } else if (strength <= 50) {
                strengthIndicator.style.backgroundColor = '#dc3545';
                feedback = 'Weak password';
            } else if (strength <= 75) {
                strengthIndicator.style.backgroundColor = '#fd7e14';
                feedback = 'Moderate password';
            } else {
                strengthIndicator.style.backgroundColor = '#20c997';
                feedback = 'Strong password!';
            }
            
            strengthText.textContent = feedback;
        });
    }
    
    // Animated Threat Level Indicator
    const threatDot = document.getElementById('threatDot');
    const threatStatus = document.getElementById('threatStatus');
    
    if (threatDot) {
        // Simulate threat level changes
        const threatLevels = [
            { color: '#20c997', status: 'System Secure' },
            { color: '#fd7e14', status: 'Elevated Risk' },
            { color: '#dc3545', status: 'High Threat' }
        ];
        
        let currentLevel = 0;
        
        // Change threat level every 5 seconds for demonstration
        setInterval(() => {
            currentLevel = (currentLevel + 1) % threatLevels.length;
            const level = threatLevels[currentLevel];
            
            threatDot.style.backgroundColor = level.color;
            threatStatus.textContent = level.status;
        }, 5000);
    }
    
    // Signup Form Handler
    const signupForm = document.getElementById('signupForm');
    const formMessage = document.getElementById('formMessage');
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            
            // Simple validation
            if (!username || !email) {
                formMessage.textContent = 'Please fill in all fields.';
                formMessage.style.color = '#dc3545';
                return;
            }
            
            // Show success message (Replace this with actual email sending logic)
            formMessage.textContent = `Thank you, ${username}! Account creation initiated. (Email functionality requires backend server)`;
            formMessage.style.color = '#20c997';
            
            // In a real application, you would send this data to a backend server here
            // For example, using Nodemailer on a Node.js server[citation:4]
            console.log(`New signup - Username: ${username}, Email: ${email}`);
            console.log('Owner would be notified at: cyberguardshield@gmail.com');
            
            // Reset form
            signupForm.reset();
        });
    }
    
    // Scroll animations for elements
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .tool-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for scroll-triggered elements
    const animatedElements = document.querySelectorAll('.feature-card, .tool-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', animateOnScroll);
    // Trigger once on load
    animateOnScroll();
});