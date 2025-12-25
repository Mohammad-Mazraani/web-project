document.addEventListener('DOMContentLoaded', () => {
    initActiveNav();
    initFormValidation();
    initBackToTop();
});

function initBackToTop() {
    const btn = document.createElement('button');  // this is for creating a button dynamically.
    btn.id = 'backToTop';
    btn.innerHTML = '&#8679;'; // this is the up arrow.
    btn.title = 'Back to Top';
    document.body.appendChild(btn);


    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {     // this is for showing and hiding the button based on the scroll position.
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });


    btn.addEventListener('click', () => {
        window.scrollTo({     // this is for scrolling to the top of the page.
            top: 0,
            behavior: 'smooth'
        });
    });
}


function initActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html'; // this is for highlighting the current page in the navigation bar.
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
}


function initFormValidation() {
    const form = document.getElementById('feedbackForm'); // this is for handling the form validation.

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

       
        document.querySelectorAll('.error-msg').forEach(el => el.classList.remove('show-error'));  // this is for reseting errors.
        document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('error'));

        let isValid = true;

       
        const nameInput = document.getElementById('name');  // this is for name validation.
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Name is required');
            isValid = false;
        }

  
        const emailInput = document.getElementById('email'); // this is for email validation.
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, 'Please enter a valid email');
            isValid = false;
        }

        
        const msgInput = document.getElementById('message'); // this is for message validation.
        if (msgInput.value.trim().length < 10) {
            showError(msgInput, 'Message must be at least 10 characters');
            isValid = false;
        }

        if (isValid) {
            const feedbackData = { 
                name: nameInput.value,  // this is for saving it in the local storage.
                email: emailInput.value,
                message: msgInput.value,
                date: new Date().toISOString()
            };

            
            const allFeedback = JSON.parse(localStorage.getItem('siteFeedback') || '[]'); // this is for getting the feedback from the local storage. 
            allFeedback.push(feedbackData);
            localStorage.setItem('siteFeedback', JSON.stringify(allFeedback));

            alert('Thank you for your feedback! It has been saved.');
            form.reset();
        }
    });
}

function showError(input, message) {
    input.classList.add('error');
    const errorDisplay = input.nextElementSibling; // this is for getting the error message.
    if (errorDisplay) {
        errorDisplay.textContent = message;
        errorDisplay.classList.add('show-error');
    }
}
