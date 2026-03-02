document.addEventListener('DOMContentLoaded', () => {
    // ELEMENTOS
    const preloader = document.getElementById('preloader');
    const scene = document.getElementById('scene');
    const fragments = document.querySelectorAll('.fragment');
    const base = document.getElementById('base');

    // GESTIÓN DEL MOVIMIENTO DEL MOUSE PARA PARALLAX
    document.addEventListener('mousemove', (e) => {
        if (!base || fragments.length === 0) return;

        // Calculamos distancia desde el centro de la pantalla
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const moveX = e.clientX - centerX;
        const moveY = e.clientY - centerY;

        // Mover base ligeramente en la dirección opuesta al mouse (Efecto de anclaje sutil)
        // La cara se mueve muy poco para mantener foco
        base.style.transform = `translate(${moveX * 0.005}px, ${moveY * 0.005}px)`;

        // Mover fragmentos flotantes según su profundidad (data-depth)
        fragments.forEach(frag => {
            const depth = parseFloat(frag.getAttribute('data-depth')) || 0;
            
            // Calculamos el desplazamiento
            const x = moveX * depth;
            const y = moveY * depth;
            
            // Añadimos una rotación sutil basada en el movimiento X
            // Hacia la derecha rota positivo, izquierda negativo
            const rotate = moveX * 0.02 * depth; 

            // Aplicamos transformación 3D para aprovechar aceleración por hardware
            frag.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg)`;
        });
    });

    // GESTIÓN DE LA INTRODUCCIÓN (Preloader)
    window.addEventListener('load', () => {
        if (preloader) {
            // Simulamos un tiempo mínimo de carga como en el video de referencia
            setTimeout(() => {
                // Iniciar animación slide-up
                preloader.style.transform = 'translateY(-100%)';
                
                // Remover el preloader del DOM después de la animación para limpiar
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 800); 
            }, 1500); 
        }
    });
});
