document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LÓGICA DEL MODAL DE VIDEO ---

    const videoThumbnails = document.querySelectorAll('.video-thumbnail');
    const modal = document.getElementById('video-modal');
    const closeModal = document.querySelector('.close-modal');
    const videoIframe = document.getElementById('video-iframe');

    videoThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            // Obtiene el ID de YouTube desde el atributo 'data-video-id'
            const videoId = thumbnail.getAttribute('data-video-id');
            // Construye la URL de YouTube para autoplay
            videoIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
            // Muestra el modal
            modal.style.display = 'block';
        });
    });

    // Función para cerrar el modal
    function closeVideoModal() {
        modal.style.display = 'none';
        // Detiene el video al cerrar
        videoIframe.src = '';
    }

    // Cierra el modal al hacer clic en la 'X'
    closeModal.addEventListener('click', closeVideoModal);

    // Cierra el modal si se hace clic fuera del contenido del video
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            closeVideoModal();
        }
    });


    // --- 2. LÓGICA DE ANIMACIÓN AL HACER SCROLL (Intersection Observer) ---

    // Selecciona todas las secciones que queremos animar
    const sectionsToAnimate = document.querySelectorAll('.animated-section');

    // Configuración del Observer
    const options = {
        root: null, // Observa en relación al viewport
        threshold: 0.15, // Se activa cuando el 15% del elemento es visible
        rootMargin: '0px'
    };

    // El "observador" que vigila las secciones
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Si la sección está entrando en la vista
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Dejamos de observar esta sección una vez que se ha animado
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Le decimos al observador qué elementos debe vigilar
    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });

});