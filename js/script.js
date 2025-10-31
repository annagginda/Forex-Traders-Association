let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("carousel-item");
    if (slides.length === 0) return;
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex - 1].style.display = "block";
}

// Active navigation link - CORRECTED LOGIC
const navLinks = document.querySelectorAll('nav a');
const currentPathname = window.location.pathname;
const currentFilename = currentPathname.split('/').pop();

navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    const targetFilename = linkHref.split('/').pop();

    // Check if the link's target filename matches the current filename
    if (targetFilename === currentFilename && currentFilename !== "") {
        link.parentElement.classList.add('active');
    // Special case for the home page (index.html) which might be an empty path or just "/"
    } else if (linkHref.includes('index.html') && (currentFilename === 'index.html' || currentPathname.endsWith('/'))) {
         link.parentElement.classList.add('active');
    }
});

// Contact form validation
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name === '' || email === '' || message === '') {
            alert('Please fill in all fields');
        } else {
            alert('Message sent successfully!');
            contactForm.reset();
        }
    });
}

// Login form validation
const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (email === '' || password === '') {
            alert('Please fill in all fields');
        } else {
            alert('Logged in successfully!');
            loginForm.reset();
        }
    });
}

// Register form validation
const registerForm = document.getElementById('register-form');

if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (name === '' || email === '' || password === '') {
            alert('Please fill in all fields');
        } else {
            alert('Registered successfully!');
            registerForm.reset();
        }
    });
}