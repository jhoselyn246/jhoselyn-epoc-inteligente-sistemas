// ==================== MENÚ HAMBURGUESA ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// ==================== HEADER SCROLL ====================
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header?.classList.add('scrolled');
    } else {
        header?.classList.remove('scrolled');
    }
});

// ==================== ACTIVE NAV LINK ====================
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== SCROLL TOP ====================
const scrollTopBtn = document.getElementById('scrollToTop');
window.addEventListener('scroll', () => {
    if (scrollTopBtn) {
        scrollTopBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
    }
});

scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==================== VALIDACIONES ====================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    if (!phone) return true;
    const re = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
    return re.test(phone);
}

// ==================== MOSTRAR CAMPO DIAGNÓSTICO ====================
const rolSelect = document.getElementById('rol');
const campoDiagnostico = document.getElementById('campoDiagnostico');

if (rolSelect) {
    rolSelect.addEventListener('change', () => {
        if (rolSelect.value === 'paciente') {
            campoDiagnostico.style.display = 'block';
        } else {
            campoDiagnostico.style.display = 'none';
        }
    });
}

// ==================== FORMULARIO PRINCIPAL ====================
const registroForm = document.getElementById('registroForm');

if (registroForm) {
    registroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        document.querySelectorAll('.error-message').forEach(el => {
            el.style.display = 'none';
            el.textContent = '';
        });
        
        const nombre = document.getElementById('nombre')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const telefono = document.getElementById('telefono')?.value.trim() || '';
        const rol = document.getElementById('rol')?.value || '';
        const mensaje = document.getElementById('mensaje')?.value.trim() || '';
        const privacidad = document.getElementById('privacidad')?.checked || false;
        
        // Validar nombre
        if (nombre === '') {
            showError('errorNombre', 'El nombre completo es obligatorio');
            isValid = false;
        } else if (nombre.length < 3) {
            showError('errorNombre', 'El nombre debe tener al menos 3 caracteres');
            isValid = false;
        }
        
        // Validar email
        if (email === '') {
            showError('errorEmail', 'El correo electrónico es obligatorio');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError('errorEmail', 'Ingresa un correo electrónico válido');
            isValid = false;
        }
        
        // Validar teléfono
        if (telefono !== '' && !validatePhone(telefono)) {
            showError('errorTelefono', 'Ingresa un número de teléfono válido');
            isValid = false;
        }
        
        // Validar rol
        if (rol === '') {
            showError('errorRol', 'Selecciona el tipo de usuario');
            isValid = false;
        }
        
        // Validar privacidad
        if (!privacidad) {
            showError('errorPrivacidad', 'Debes aceptar la política de privacidad');
            isValid = false;
        }
        
        if (isValid) {
            // Crear objeto de registro
            const registro = {
                id: Date.now(),
                nombre: nombre,
                email: email,
                telefono: telefono,
                rol: rol,
                diagnostico: document.getElementById('diagnostico')?.value || '',
                mensaje: mensaje,
                fecha: new Date().toISOString()
            };
            
            // Guardar en localStorage (simula BD)
            let registros = JSON.parse(localStorage.getItem('epoc_inteligente_registros') || '[]');
            registros.push(registro);
            localStorage.setItem('epoc_inteligente_registros', JSON.stringify(registros));
            
            // Mostrar mensaje de éxito
            const formMessage = document.getElementById('formMessage');
            formMessage.className = 'form-message success';
            formMessage.innerHTML = '<i class="fas fa-check-circle"></i> ¡Registro exitoso! Nos contactaremos en las próximas 24 horas para activar tu cuenta.';
            
            registroForm.reset();
            if (campoDiagnostico) campoDiagnostico.style.display = 'none';
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
            
            console.log('Nuevo registro EPOC:', registro);
            console.log('Total registros:', registros.length);
        }
    });
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// ==================== NEWSLETTER ====================
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail')?.value.trim() || '';
        
        if (validateEmail(email)) {
            let suscriptores = JSON.parse(localStorage.getItem('epoc_inteligente_newsletter') || '[]');
            if (!suscriptores.includes(email)) {
                suscriptores.push(email);
                localStorage.setItem('epoc_inteligente_newsletter', JSON.stringify(suscriptores));
                alert('¡Gracias por suscribirte a nuestro newsletter sobre EPOC!');
            } else {
                alert('Ya estás suscrito a nuestro newsletter');
            }
            newsletterForm.reset();
        } else {
            alert('Por favor, ingresa un correo electrónico válido');
        }
    });
}

// ==================== ANIMACIONES SCROLL ====================
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-item, .module-card, .model-tag').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ==================== DEBUG CONSOLA ====================
console.log('=== PLATAFORMA EPOC INTELIGENTE ===');
console.log('Estructura implementada:');
console.log('- Models: Usuario, Rol, Medico, Paciente, Sintomas, Diagnostico, Tratamiento, Medicamento, Alerta, Prediccion, Mensaje, Notificacion');
console.log('- Controllers: auth, usuario, medico, paciente, diagnostico, tratamiento, sintomas, ia, dashboard');
console.log('- Services: auth_service, usuario_service, ia_service, email_service');
console.log('- Repositories: base_repository, usuario_repository, medico_repository, paciente_repository');
console.log('=====================================');