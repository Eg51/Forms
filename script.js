(function() {
    emailjs.init("");
})();

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.querySelector('.submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

          
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

           
            emailjs.sendForm("service_c26vbvq","template_fms84xx", this)
                .then(() => {
                   
                    submitBtn.innerText = 'Message Sent!';
                    submitBtn.style.backgroundColor = '#28a745'; // Success Green
                    alert('Thanks! Your message has been sent to at@gmail.com');
                    
                    contactForm.reset(); // Clear the form
                    
                
                    setTimeout(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.style.backgroundColor = '#007bff';
                        submitBtn.disabled = false;
                        submitBtn.style.opacity = '1';
                    }, 3000);
                })
                .catch((error) => {
                    // Error Handling
                    console.error('EmailJS Error:', error);
                    submitBtn.innerText = 'Error! Try Again';
                    submitBtn.style.backgroundColor = '#dc3545'; // Error Red
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    alert('Failed to send message. Check the console for the error.');
                });
        });
    }
});