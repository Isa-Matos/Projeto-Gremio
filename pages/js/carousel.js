document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.carousel').forEach(carousel => {
        const track = carousel.querySelector('.carousel-track');
        const images = track.querySelectorAll('img');
        const prevBtn = carousel.querySelector('.prev');
        const nextBtn = carousel.querySelector('.next');
        
        let index = 0;
        const total = images.length;
        
        // Configura largura inicial
        images.forEach(img => {
            img.style.width = carousel.offsetWidth + 'px';
        });
        
        function update() {
            track.style.transform = `translateX(-${index * carousel.offsetWidth}px)`;
            prevBtn.disabled = index === 0;
            nextBtn.disabled = index === total - 1;
        }
        
        nextBtn.onclick = () => {
            if (index < total - 1) {
                index++;
                update();
            }
        };
        
        prevBtn.onclick = () => {
            if (index > 0) {
                index--;
                update();
            }
        };
        
        // Inicializar
        update();
        
        // Redimensionamento
        window.onresize = () => {
            images.forEach(img => {
                img.style.width = carousel.offsetWidth + 'px';
            });
            track.style.width = (carousel.offsetWidth * total) + 'px';
            update();
        };
    });
});