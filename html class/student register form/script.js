document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        dob: document.getElementById('dob').value,
        gender: document.getElementById('gender').value,
        address: document.getElementById('address').value,
        course: document.getElementById('course').value,
        year: document.getElementById('year').value,
        qualification: document.getElementById('qualification').value
    };
    
    // Validate phone number
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(formData.phone.replace(/[-\s]/g, ''))) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }
    
    // Success message
    alert('Registration Successful!\n\nWelcome, ' + formData.fullName + '!\n\nYour registration for ' + 
          document.getElementById('course').options[document.getElementById('course').selectedIndex].text + 
          ' has been submitted successfully.');
    
    // Reset form
    this.reset();
});

// Add smooth animations to inputs
const inputs = document.querySelectorAll('input, select, textarea');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});
