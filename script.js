/* ==========================================
   SCROLL SUAVE
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const destino = document.querySelector(
            this.getAttribute('href')
        );

        if (destino) {

            destino.scrollIntoView({

                behavior: 'smooth',
                block: 'start'

            });

        }

    });

});

/* ==========================================
   VALIDACIÓN FORMULARIO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const nombre =
            document.getElementById("nombre").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const mensaje =
            document.getElementById("mensaje").value.trim();

        if (
            nombre === "" ||
            email === "" ||
            mensaje === ""
        ) {

            alert(
                "⚠️ Todos los campos son obligatorios."
            );

            return;
        }

        if (!validarEmail(email)) {

            alert(
                "📧 Introduce un correo válido."
            );

            return;
        }

        abrirCorreo(nombre, email, mensaje);

    });

});

/* ==========================================
   VALIDAR EMAIL
========================================== */

function validarEmail(email) {

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

/* ==========================================
   ABRIR CLIENTE DE CORREO
========================================== */

function abrirCorreo(nombre, email, mensaje) {

    const destino =
        "clinicaveterinaria@email.com";

    const asunto =
        encodeURIComponent(
            "Consulta desde la Web Veterinaria"
        );

    const cuerpo =
        encodeURIComponent(
            `Nombre: ${nombre}\n\nCorreo: ${email}\n\nMensaje:\n${mensaje}`
        );

    window.location.href =
        `mailto:${destino}?subject=${asunto}&body=${cuerpo}`;

    mostrarModal();

}

/* ==========================================
   MODAL CONFIRMACIÓN
========================================== */

function mostrarModal() {

    const modalElemento =
        document.getElementById("correoModal");

    if (!modalElemento) return;

    const modal =
        new bootstrap.Modal(modalElemento);

    modal.show();

}

/* ==========================================
   BOTÓN WHATSAPP
========================================== */

function abrirWhatsApp() {

    const telefono =
        "18095551234";

    const mensaje =
        encodeURIComponent(
            "Hola 🐾, deseo agendar una cita para mi mascota."
        );

    window.open(
        `https://wa.me/${telefono}?text=${mensaje}`,
        "_blank"
    );

}

/* ==========================================
   EFECTO NAVBAR AL HACER SCROLL
========================================== */

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".custom-navbar");

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.30)";

    } else {

        navbar.style.boxShadow =
            "none";

    }

});

/* ==========================================
   ANIMACIÓN TARJETAS
========================================== */

const tarjetas =
    document.querySelectorAll(
        ".service-card, .team-card, .client-card"
    );

const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );

tarjetas.forEach(card => {

    observer.observe(card);

});

/* ==========================================
   MENSAJE DE BIENVENIDA
========================================== */

window.addEventListener("load", () => {

    console.log(
        "🐾 Clínica Veterinaria Happy Pets cargada correctamente."
    );

});

/* ==========================================
   FECHA AUTOMÁTICA FOOTER
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const year =
            document.getElementById("year");

        if (year) {

            year.textContent =
                new Date().getFullYear();

        }

    }
);

/* ==========================================
   CARRUSEL AUTOMÁTICO
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const carousel =
            document.querySelector(
                "#clientesCarousel"
            );

        if (!carousel) return;

        new bootstrap.Carousel(
            carousel,
            {
                interval: 5000,
                ride: "carousel",
                pause: "hover"
            }
        );

    }
);

/* ==========================================
   EFECTO HOVER BOTONES
========================================== */

document
    .querySelectorAll(
        ".btn, .hero-btn"
    )
    .forEach(btn => {

        btn.addEventListener(
            "mouseenter",
            () => {

                btn.style.transform =
                    "scale(1.05)";

            }
        );

        btn.addEventListener(
            "mouseleave",
            () => {

                btn.style.transform =
                    "scale(1)";

            }
        );

    });

/* ==========================================
   PROTECCIÓN ERRORES JS
========================================== */

window.onerror = function (
    mensaje,
    archivo,
    linea
) {

    console.error(
        "Error detectado:",
        mensaje,
        archivo,
        linea
    );

    return true;

};