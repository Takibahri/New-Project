document.addEventListener('DOMContentLoaded', () => {

    
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('.theme-icon');
    const preferredTheme = localStorage.getItem('theme');

    const setTheme = (mode) => {
        if (mode === 'dark') {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            themeIcon.textContent = '☀️';
            themeToggle.setAttribute('aria-label', 'Cambiar a modo día');
        } else {
            document.body.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
            themeIcon.textContent = '🌙';
            themeToggle.setAttribute('aria-label', 'Cambiar a modo noche');
        }
        localStorage.setItem('theme', mode);
    };

    if (preferredTheme === 'dark') {
        setTheme('dark');
    } else if (preferredTheme === 'light') {
        setTheme('light');
    } else {
        setTheme('light');
    }

    themeToggle.addEventListener('click', () => {
        const currentMode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        setTheme(currentMode === 'dark' ? 'light' : 'dark');
    });


    
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Se muestra el botón si el usuario baja más de 400px en vertical
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    
    const form = document.getElementById('travel-contact-form');
    const inputNombre = document.getElementById('nombre');
    const inputEmail = document.getElementById('email');
    const inputMensaje = document.getElementById('mensaje');

    const errorNombre = document.getElementById('error-nombre');
    const errorEmail = document.getElementById('error-email');
    const errorMensaje = document.getElementById('error-mensaje');
    const successMessage = document.getElementById('success-message');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        let isFormValid = true;

        errorNombre.textContent = '';
        errorEmail.textContent = '';
        errorMensaje.textContent = '';
        successMessage.style.display = 'none';

        
        if (inputNombre.value.trim() === '') {
            errorNombre.textContent = 'Por favor, introduce tu nombre completo.';
            isFormValid = false;
        }

        
        if (inputEmail.value.trim() === '') {
            errorEmail.textContent = 'Por favor, introduce tu correo electrónico.';
            isFormValid = false;
        } else if (!inputEmail.value.includes('@')) {
            errorEmail.textContent = 'El correo electrónico debe incluir un carácter "@".';
            isFormValid = false;
        }

        if (inputMensaje.value.trim() === '') {
            errorMensaje.textContent = 'Cuéntanos un poco qué tipo de viaje te gustaría organizar.';
            isFormValid = false;
        }

        if (isFormValid) {
            successMessage.style.display = 'block';
            form.reset(); 
        }
    });
});