// Sticky header shadow
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 60
        ? '0 4px 30px rgba(52,56,59,0.12)'
        : '0 2px 20px rgba(52,56,59,0.06)';
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
});

// Dropdown en mobile (tap)
document.querySelectorAll('.has-dropdown > a').forEach(link => {
    link.addEventListener('click', function (e) {
        if (window.innerWidth <= 1100) {
            e.preventDefault();
            this.parentElement.classList.toggle('open');
        }
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offset = 80;
            window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
            nav.classList.remove('open');
        }
    });
});

// Animate on scroll (fade in)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.servicio-card, .stat-item, .pub-item, .area-card, .consultoria-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ── Formulario de contacto ──────────────────────────────
// Envía a la misma tabla CRM (Supabase) que usan los demás sitios del
// ecosistema (registros_web_especialistas) -- el consultorio revisa
// las solicitudes desde ahí. El tipo de consulta elegido viaja en
// "especialidad" y el mensaje + datos adicionales en "motivo".
async function enviarConsulta(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-contacto');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    document.getElementById('contacto-error').style.display = 'none';

    const nombre = document.getElementById('c-nombre').value.trim();
    const tipo = document.getElementById('c-tipo').value;
    const institucion = document.getElementById('c-institucion').value.trim();
    const telefono = document.getElementById('c-telefono').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const mensaje = document.getElementById('c-mensaje').value.trim();

    let motivo = mensaje;
    if (institucion) motivo = `Institución/organización: ${institucion}\n\n${motivo}`;

    try {
        const res = await fetch('https://odubarcjivqocmzcbbmf.supabase.co/rest/v1/registros_web_especialistas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': 'sb_publishable_Asle1ydyGTyzG-OnJrM31A_cy45LYVM',
                'Authorization': 'Bearer sb_publishable_Asle1ydyGTyzG-OnJrM31A_cy45LYVM',
                'Prefer': 'return=minimal'
            },
            body: JSON.stringify({
                fuente: 'web-vaninavillagra',
                nombre: nombre,
                telefono: telefono || null,
                email: email,
                especialidad: tipo,
                motivo: motivo || null
            })
        });
        if (!res.ok) throw new Error('No se pudo enviar tu consulta. Probá de nuevo o escribinos por correo.');

        document.getElementById('reg-success').style.display = 'block';
        document.getElementById('contacto-form').style.display = 'none';

    } catch (err) {
        document.getElementById('contacto-error').textContent = err.message;
        document.getElementById('contacto-error').style.display = 'block';
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar consulta';
    }
}
